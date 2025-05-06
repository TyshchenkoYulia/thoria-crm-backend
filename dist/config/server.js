"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const express_session_1 = __importDefault(require("express-session"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const swagger_1 = require("../docs/swagger");
const global_routes_1 = __importDefault(require("../routes/global.routes"));
const config_1 = __importDefault(require("./config"));
const prismaClient_1 = __importDefault(require("./prismaClient"));
const redisClient_1 = require("./redisClient");
const app = (0, express_1.default)();
app.use((0, helmet_1.default)()); // Увімкнення базового захисту
// Обмеження кількості запитів (100 запитів на 15 хвилин)
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Забагато запитів з вашого IP, спробуйте пізніше.'
});
if (process.env.NODE_ENV !== 'test') {
    app.use('/api', limiter); // Застосування обмеження на всі /api запити
}
// Налаштування сесій
app.use((0, express_session_1.default)({
    secret: 'crm-system', // Секрет для підпису сесій (краще винести в .env)
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Увімкнути true для HTTPS у продакшені
        httpOnly: true, // Забороняє доступ до cookie з JavaScript
        maxAge: 1000 * 60 * 10 // Час життя сесії: 10 хвилин
    }
}));
app.use((0, morgan_1.default)('combined')); // Логування запитів у детальному форматі
// Дозвіл запитів з фронтенду
app.use((0, cors_1.default)({
    origin: config_1.default.CLIENT_DOMAIN, // Дозволене джерело (фронтенд)
    credentials: true, // Дозвіл на відправлення cookie
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Дозволені методи
    preflightContinue: false,
    optionsSuccessStatus: 204
}));
app.use(express_1.default.json()); // Парсинг JSON-тіла запитів
app.use(express_1.default.urlencoded({ extended: true })); // Парсинг form-urlencoded даних
app.use((0, cookie_parser_1.default)()); // Парсинг cookie з запитів
// Головні маршрути, що починаються з /api
app.use('/api', global_routes_1.default);
(0, swagger_1.setupSwagger)(app);
// Глобальний обробник помилок
app.use((err, req, res, next) => {
    res.setHeader('Content-Type', 'application/json');
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    res.status(status).json({
        message: message,
        status: status
    });
});
// Підключення до бази даних через Prisma
prismaClient_1.default
    .$connect()
    .then(() => console.log('Connected to PostgreSQL(Azure) via Prisma'))
    .catch((err) => {
    console.error('Database connection error:', err);
    process.exit(1);
});
// Закриття підключення до бази даних при зупиненні процесу
process.on('SIGINT', () => __awaiter(void 0, void 0, void 0, function* () {
    yield prismaClient_1.default.$disconnect();
    console.log('Disconnected from database');
    process.exit(0);
}));
// Підключення до бази даних Redis
redisClient_1.redis.on('connect', () => {
    console.log('Connected to Redis(Azure)');
});
// Закриття підключення до бази даних
redisClient_1.redis.on('error', (err) => {
    console.error('Redis error:', err);
});
exports.default = app;
