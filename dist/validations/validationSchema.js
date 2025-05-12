"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.passwordResetSchema = exports.checkEmailSchema = exports.loginSchema = exports.registerSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.registerSchema = joi_1.default.object({
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string().min(6).required().messages({
        'string.pattern.base': 'Пароль повинен містити мінімум 6 символів.'
    }),
    firstName: joi_1.default.string().max(20).required(),
    lastName: joi_1.default.string().max(20).required(),
    target: joi_1.default.string().valid('TRAINEE', 'MENTOR', 'PARTNER'),
    phone: joi_1.default.string().max(20).required(),
    scheduleStart: joi_1.default.string().required(),
    scheduleEnd: joi_1.default.string().required(),
    userStartDate: joi_1.default.date().default(() => new Date()),
    timeZone: joi_1.default.string().required(),
    linkedin: joi_1.default.string().allow('').optional(),
    // isVerified: Joi.boolean().default(false),
    // isAdmin: Joi.boolean().default(false),
    roles: joi_1.default.array().items(joi_1.default.string()).min(1).required(),
    skills: joi_1.default.array().items(joi_1.default.string()).min(1).required()
});
exports.loginSchema = joi_1.default.object({
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string().min(6).required()
});
exports.checkEmailSchema = joi_1.default.object({
    email: joi_1.default.string().email().required()
});
exports.passwordResetSchema = joi_1.default.object({
    token: joi_1.default.string().required(),
    password: joi_1.default.string().min(6).required().messages({
        'string.pattern.base': 'Пароль повинен містити мінімум 6 символів.'
    })
});
