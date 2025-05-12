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
class UserController {
    constructor(userService) {
        this.userService = userService;
        this.requestPasswordReset = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { email } = req.body;
                const message = yield this.userService.requestPasswordReset(email);
                res.status(200).json({ message });
            }
            catch (error) {
                next(error);
            }
        });
        this.passwordReset = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { token, password } = req.body;
                const message = yield this.userService.passwordReset(password, token);
                res.status(200).json({ message });
            }
            catch (error) {
                next(error);
            }
        });
        this.getAllUsers = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield this.userService.getAllUsers();
                res.status(200).json({ users });
            }
            catch (error) {
                next(error);
            }
        });
        this.getUserById = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                const user = yield this.userService.getUserById(id);
                res.status(200).json({ user });
            }
            catch (error) {
                next(error);
            }
        });
        this.deleteByEmail = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { email } = req.body;
                const result = yield this.userService.deleteByEmail(email);
                res.status(200).json({ result });
            }
            catch (error) {
                next(error);
            }
        });
        this.deleteAll = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.userService.deleteAll();
                res.status(200).json({ result });
            }
            catch (error) {
                next(error);
            }
        });
    }
}
exports.default = UserController;
