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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
class AuthController {
    constructor(authService) {
        this.authService = authService;
        this.register = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const userData = req.body;
                const message = yield this.authService.register(userData);
                res.status(200).json({ message });
            }
            catch (error) {
                next(error);
            }
        });
        this.login = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const credentials = req.body;
                const token = yield this.authService.login(credentials);
                res.status(200).json({ token });
            }
            catch (error) {
                next(error);
            }
        });
        this.verifyEmail = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { token } = req.query;
                if (!token) {
                    res.status(400).send('Токен відсутній.');
                }
                const result = yield this.authService.verifyEmail(token, req.session);
                res.status(201).send(result);
            }
            catch (error) {
                next(error);
            }
        });
        this.checkExistUser = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { email } = req.body;
                const isCreated = yield this.authService.checkExistUser(email);
                res.status(200).json({
                    message: isCreated
                        ? 'Користувач зареєстрований'
                        : 'Користувача не знайдено',
                    isCreated: isCreated ? true : false
                });
            }
            catch (error) {
                next(error);
            }
        });
    }
}
exports.AuthController = AuthController;
exports.default = AuthController;
