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
exports.sendPasswordResetEmail = exports.sendAuthenticationEmail = exports.TEMPLATES_DIR = void 0;
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = __importDefault(require("../config/config"));
const transporter = nodemailer_1.default.createTransport({
    host: config_1.default.SMTP_HOST,
    port: Number(config_1.default.SMTP_PORT),
    secure: false,
    auth: {
        user: config_1.default.SMTP_USER,
        pass: config_1.default.SMTP_PASSWORD
    }
});
exports.TEMPLATES_DIR = node_path_1.default.join(process.cwd(), 'src', 'templates');
const sendAuthenticationEmail = (name, email, link) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const templatePath = node_path_1.default.join(exports.TEMPLATES_DIR, 'registration-confirm.html');
        const htmlTemplate = yield promises_1.default.readFile(templatePath, 'utf-8');
        const htmlPage = htmlTemplate
            .replace(/{{link}}/g, link)
            .replace(/{{name}}/g, name);
        yield transporter.sendMail({
            from: config_1.default.SMTP_FROM,
            to: email,
            subject: 'Підтвердження реєстрації. @Topizdato',
            html: htmlPage
        });
    }
    catch (error) {
        throw new Error('Помилка відправлення листа.');
    }
});
exports.sendAuthenticationEmail = sendAuthenticationEmail;
const sendPasswordResetEmail = (name, email, link) => __awaiter(void 0, void 0, void 0, function* () {
    const templatePath = node_path_1.default.join(exports.TEMPLATES_DIR, 'password-reset.html');
    try {
        const htmlTemplate = yield promises_1.default.readFile(templatePath, 'utf-8');
        const htmlPage = htmlTemplate
            .replace(/{{link}}/g, link)
            .replace(/{{name}}/g, name);
        yield transporter.sendMail({
            from: config_1.default.SMTP_FROM,
            to: email,
            subject: 'Відновлення паролю. @Topizdato',
            html: htmlPage
        });
    }
    catch (error) {
        throw new Error('Помилка відправлення листа.');
    }
});
exports.sendPasswordResetEmail = sendPasswordResetEmail;
