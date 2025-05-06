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
class ProjectController {
    constructor(projectService) {
        this.projectService = projectService;
    }
    getProjects(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const page = Number(req.query.page) || 1;
                const limit = Number(req.query.per_page) || 12;
                const skip = (page - 1) * limit;
                const sortDate = req.query.sort_date === 'asc' ? 'asc' : 'desc';
                const filterStatus = Array.isArray(req.query.filter_status)
                    ? req.query.filter_status
                    : req.query.filter_status
                        ? [req.query.filter_status]
                        : [];
                const filterRole = typeof req.query.filter_role === 'string' ? req.query.filter_role : null;
                const filters = {
                    status: filterStatus,
                    role: filterRole
                };
                const projects = yield this.projectService.getProjects({
                    filters,
                    skip,
                    limit,
                    sortDate
                });
                res.status(200).json({ projects });
            }
            catch (error) {
                next(error);
            }
        });
    }
    deleteProject(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                const project = yield this.projectService.deleteProjectById(+id);
                res.status(200).json({ message: 'Проєкт успішно видалено', project });
            }
            catch (error) {
                next(error);
            }
        });
    }
}
exports.default = ProjectController;
