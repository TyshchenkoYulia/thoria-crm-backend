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
class UserService {
    requestPasswordReset(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield prismaClient_1.default.user.findUnique({ where: { email } });
            if (!user) {
                const error = new Error('Користувач не зареєстрований.');
                error.status = 404;
                throw error;
            }
            const token = jsonwebtoken_1.default.sign({ email }, config_1.default.JWT_SECRET, { expiresIn: '10m' });
            const resetLink = `${config_1.default.CLIENT_DOMAIN}/login/new-password?token=${token}`;
            yield redisClient_1.redis.set(token, email, 'EX', 600);
            yield (0, sendEmail_1.sendPasswordResetEmail)(user.firstName, email, resetLink);
            return 'Лист для відновлення паролю відправлено на пошту.';
        });
    }
    passwordReset(password, token) {
        return __awaiter(this, void 0, void 0, function* () {
            let decoded;
            try {
                decoded = jsonwebtoken_1.default.verify(token, config_1.default.JWT_SECRET);
            }
            catch (err) {
                throw new Error('Недійсний або протермінований токен.');
            }
            const redisEmail = yield redisClient_1.redis.get(token);
            if (!redisEmail || redisEmail !== decoded.email) {
                throw new Error('Токен недійсний або вже використаний');
            }
            yield redisClient_1.redis.del(token);
            const user = yield prismaClient_1.default.user.findUnique({
                where: { email: decoded.email }
            });
            if (!user) {
                throw new Error('Користувач не зареєстрований.');
            }
            const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
            yield prismaClient_1.default.user.update({
                where: { id: user.id },
                data: { password: hashedPassword }
            });
            return 'Пароль успішно змінено.';
        });
    }
    deleteByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield prismaClient_1.default.user.findUnique({ where: { email } });
            if (!user) {
                throw new Error('Користувач не зареєстрований.');
            }
            yield prismaClient_1.default.user.delete({ where: { email: email } });
            return `Користувач ${email} успішно  видалений`;
        });
    }
    deleteAll() {
        return __awaiter(this, void 0, void 0, function* () {
            yield prismaClient_1.default.user.deleteMany({});
            return 'Всі користувачі успішно видалені';
        });
    }
    getAllUsers() {
        return __awaiter(this, void 0, void 0, function* () {
            return prismaClient_1.default.user.findMany();
        });
    }
    getUserById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const user = yield prismaClient_1.default.user.findUnique({
                where: { id },
                include: {
                    roles: {
                        select: { name: true }
                    },
                    skills: {
                        select: { skill_name: true }
                    },
                    projects: {
                        include: {
                            sector: {
                                select: { sector_name: true }
                            },
                            projectStatus: {
                                select: {
                                    staffed: true,
                                    unstaffed: true,
                                    blocked: true,
                                    frozen: true,
                                    completed: true
                                }
                            },
                            stakeholders: {
                                select: {
                                    firstName: true,
                                    lastName: true,
                                    email: true
                                }
                            }
                        }
                    },
                    timeZone: {
                        select: {
                            label: true
                        }
                    },
                    reviews: {
                        select: {
                            id: true,
                            nameFrom: true,
                            message: true,
                            date: true
                        }
                    }
                }
            });
            if (!user) {
                const error = new Error('Користувача не знайдено.');
                error.status = 404;
                throw error;
            }
            return {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                phone: user.phone,
                userPhoto: user.userPhoto,
                linkedin: user.linkedin,
                timeZone: (_a = user.timeZone) === null || _a === void 0 ? void 0 : _a.label,
                slack: user.slack,
                telegram: user.telegram,
                scheduleStart: user.scheduleStart,
                scheduleEnd: user.scheduleEnd,
                userStartDate: user.userStartDate,
                isVerified: user.isVerified,
                growthPlan: user.growthPlan,
                experience: user.experience,
                target: user.target,
                roles: user.roles.map((role) => role.name),
                skills: user.skills.map((skill) => skill.skill_name),
                projects: user.projects.map((project) => ({
                    name: project.name,
                    photo: project.photo,
                    shortDescription: project.shortDescription,
                    description: project.description,
                    goals: project.goals,
                    projectStartDate: project.projectStartDate,
                    deadline: project.deadline,
                    projectStatus: project.projectStatus,
                    sector: project.sector,
                    stakeholders: project.stakeholders.map((stakeholder) => ({
                        firstName: stakeholder.firstName,
                        lastName: stakeholder.lastName,
                        email: stakeholder.email
                    }))
                })),
                reviews: user.reviews
            };
        });
    }
}
exports.default = UserService;
