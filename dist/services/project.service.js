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
// Логіка для роботи з проектами
const prismaClient_1 = __importDefault(require("../config/prismaClient"));
class ProjectService {
    getProjects(_a) {
        return __awaiter(this, arguments, void 0, function* ({ filters, skip = 0, limit = 12, sortDate = 'desc' }) {
            try {
                const { status = [], role = null } = filters;
                const whereClause = {};
                if (status.length > 0) {
                    whereClause.projectStatus = { in: status };
                }
                if (role && role !== 'any') {
                    whereClause.users = {
                        some: {
                            role: role
                        }
                    };
                }
                const projects = yield prismaClient_1.default.project.findMany({
                    where: whereClause,
                    orderBy: {
                        projectStartDate: sortDate
                    },
                    skip,
                    take: limit
                });
                return projects;
            }
            catch (error) {
                throw new Error('Помилка отримання відфільтрованих проектів!');
            }
        });
    }
    deleteProjectById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const existingProject = yield prismaClient_1.default.project.findUnique({ where: { id } });
                if (!existingProject) {
                    throw new Error('Проєкт не знайдено!');
                }
                return yield prismaClient_1.default.project.delete({ where: { id } });
            }
            catch (error) {
                throw new Error('Помилка видалення проєкту!');
            }
        });
    }
}
exports.default = ProjectService;
