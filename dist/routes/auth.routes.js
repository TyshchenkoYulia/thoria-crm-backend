"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_controller_1 = require("../controllers/auth.controller");
const validateBody_1 = require("../middlewares/validateBody");
const auth_service_1 = __importDefault(require("../services/auth.service"));
const authController = new auth_controller_1.AuthController(new auth_service_1.default());
const router = express_1.default.Router();
router.post('/check-email', validateBody_1.validateCheckEmailBody, authController.checkExistUser);
router.post('/register', validateBody_1.validateRegisterBody, authController.register);
router.post('/login', validateBody_1.validateLoginBody, authController.login);
router.get('/verify-email', authController.verifyEmail);
exports.default = router;
