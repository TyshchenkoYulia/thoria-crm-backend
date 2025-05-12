"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const joi_1 = __importDefault(require("joi"));
dotenv_1.default.config();
const envSchema = joi_1.default.object({
    DATABASE_URL: joi_1.default.string().required(),
    REDIS_HOST: joi_1.default.string().required(),
    REDIS_PORT: joi_1.default.number().required(),
    REDIS_PASSWORD: joi_1.default.string().required(),
    PORT: joi_1.default.number().required(),
    JWT_SECRET: joi_1.default.string().required(),
    SMTP_FROM: joi_1.default.string().email().required(),
    SMTP_HOST: joi_1.default.string().required(),
    SMTP_PORT: joi_1.default.number().required(),
    SMTP_USER: joi_1.default.string().required(),
    SMTP_PASSWORD: joi_1.default.string().required(),
    APP_DOMAIN: joi_1.default.string().uri().required(),
    CLIENT_DOMAIN: joi_1.default.string().uri().required()
}).unknown(true);
const { error, value: envVars } = envSchema.validate(process.env, {
    abortEarly: false
    // allowUnknown: true, // Дозволяє інші змінні середовища, якщо потрібно
});
if (error) {
    console.error('Invalid environment variables:', error.details);
    process.exit(1);
}
const config = {
    databaseUrl: envVars.DATABASE_URL,
    PORT: envVars.PORT,
    REDIS_HOST: envVars.REDIS_HOST,
    REDIS_PORT: envVars.REDIS_PORT,
    REDIS_PASSWORD: envVars.REDIS_PASSWORD,
    JWT_SECRET: envVars.JWT_SECRET,
    SMTP_FROM: envVars.SMTP_FROM,
    SMTP_HOST: envVars.SMTP_HOST,
    SMTP_PORT: envVars.SMTP_PORT,
    SMTP_USER: envVars.SMTP_USER,
    SMTP_PASSWORD: envVars.SMTP_PASSWORD,
    APP_DOMAIN: envVars.APP_DOMAIN,
    CLIENT_DOMAIN: envVars.CLIENT_DOMAIN
};
exports.default = config;
