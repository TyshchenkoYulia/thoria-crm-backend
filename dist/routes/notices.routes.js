"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const notice_controller_1 = require("../controllers/notice.controller");
const router = express_1.default.Router();
router.get('/skills', notice_controller_1.NoticeController.skills);
router.get('/rolesRegister', notice_controller_1.NoticeController.rolesRegister);
router.get('/positions', notice_controller_1.NoticeController.position);
router.get('/sectors', notice_controller_1.NoticeController.sector);
exports.default = router;
