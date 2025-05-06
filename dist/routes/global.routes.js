"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_routes_1 = __importDefault(require("./auth.routes"));
const notices_routes_1 = __importDefault(require("./notices.routes"));
const user_routes_1 = __importDefault(require("./user.routes"));
const project_routes_1 = __importDefault(require("./project.routes"));
const router = express_1.default.Router();
router.use('/auth', auth_routes_1.default);
router.use('/notices', notices_routes_1.default);
router.use('/users', user_routes_1.default);
router.use('/projects', project_routes_1.default);
exports.default = router;
