"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = __importDefault(require("../controllers/user.controller"));
const validateBody_1 = require("../middlewares/validateBody");
const user_service_1 = __importDefault(require("../services/user.service"));
const router = express_1.default.Router();
const userController = new user_controller_1.default(new user_service_1.default());
router.post('/request-password-reset', validateBody_1.validateCheckEmailBody, userController.requestPasswordReset);
router.post('/reset-password', validateBody_1.validatePasswordResetBody, userController.passwordReset);
router.post('/delete-by-email', validateBody_1.validateCheckEmailBody, userController.deleteByEmail);
router.get('/users', userController.getAllUsers);
router.get('/users/:id', userController.getUserById);
// router.post('/delete', userController.deleteAll)
//GET /api/users 
//GET /api/users/{id} 
//PUT /api/users/{id} 
//DELETE /api/users/{id} 
//GET /api/users/{id}/reviews 
exports.default = router;
