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
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../config/config"));
const prismaClient_1 = __importDefault(require("../config/prismaClient"));
const redisClient_1 = require("../config/redisClient");
const sendEmail_1 = require("../utils/sendEmail");
class AuthService {
    register(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const email = data.email;
            const existingUser = yield prismaClient_1.default.user.findUnique({
                where: { email }
            });
            if (existingUser) {
                const error = new Error('Користувач вже зареєстрований.');
                error.status = 409;
                throw error;
            }
            const hashedPassword = yield bcryptjs_1.default.hash(data.password, 10);
            const token = jsonwebtoken_1.default.sign({ email }, config_1.default.JWT_SECRET, { expiresIn: '10m' });
            const userData = Object.assign(Object.assign({}, data), { password: hashedPassword, isVerified: true });
            yield redisClient_1.redis.set(token, JSON.stringify(userData), 'EX', 600);
            const verificationLink = `${config_1.default.CLIENT_DOMAIN}/register/verify-email?token=${token}`;
            yield (0, sendEmail_1.sendAuthenticationEmail)(data.firstName, email, verificationLink);
            return 'Лист підтвердження відправлено на пошту.';
        });
    }
    verifyEmail(token, session) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const redisData = yield redisClient_1.redis.get(token);
                if (!redisData) {
                    throw new Error('Сесія закінчилась або токен недійсний.');
                }
                const sessionData = JSON.parse(redisData);
                yield redisClient_1.redis.del(token);
                const newUser = yield prismaClient_1.default.user.create({
                    data: Object.assign(Object.assign({}, sessionData), { roles: {
                            create: sessionData.roles.map((roleName) => ({
                                role: {
                                    connectOrCreate: {
                                        where: { name: roleName },
                                        create: { name: roleName }
                                    }
                                }
                            }))
                        }, skills: {
                            create: sessionData.skills.map((skillName) => ({
                                skill: {
                                    connectOrCreate: {
                                        where: { name: skillName },
                                        create: { name: skillName }
                                    }
                                }
                            }))
                        }, timeZone: {
                            connectOrCreate: {
                                where: { timeZone: sessionData.timeZone },
                                create: { timeZone: sessionData.timeZone }
                            }
                        } })
                });
                session.destroy((err) => {
                    if (err)
                        console.error('Помилка сесії:', err);
                });
                return {
                    message: 'Користувач успішно зареєстрований',
                    user: newUser.email
                };
            }
            catch (error) {
                console.error('Помилка при створені користувача:', error);
                throw new Error('Помилка при створені користувача.');
            }
        });
    }
    login(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const { email, password } = data;
            const existingUser = yield prismaClient_1.default.user.findUnique({
                where: { email }
            });
            if (!existingUser) {
                const error = new Error('Користувача не існує.');
                error.status = 404;
                throw error;
            }
            const isPasswordCorrect = yield bcryptjs_1.default.compare(password, existingUser.password);
            if (!isPasswordCorrect) {
                const error = new Error('Неправильний пароль.');
                error.status = 401;
                throw error;
            }
            const accessToken = yield jsonwebtoken_1.default.sign({ userId: existingUser.id, email: existingUser.email }, config_1.default.JWT_SECRET, { expiresIn: '1h' });
            return accessToken;
        });
    }
    checkExistUser(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingUser = yield prismaClient_1.default.user.findUnique({
                where: { email }
            });
            return existingUser;
        });
    }
}
exports.default = AuthService;
