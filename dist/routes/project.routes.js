"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Маршрути для роботи з проектами
const express_1 = __importDefault(require("express"));
const project_controller_1 = __importDefault(require("../controllers/project.controller"));
const project_service_1 = __importDefault(require("../services/project.service"));
const projectController = new project_controller_1.default(new project_service_1.default());
const router = express_1.default.Router();
router.get('/', projectController.getProjects);
router.delete('/:id', projectController.deleteProject);
exports.default = router;
