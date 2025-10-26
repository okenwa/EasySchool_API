"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcademicsController = void 0;
const common_1 = require("@nestjs/common");
const academics_service_1 = require("./academics.service");
const create_academic_year_dto_1 = require("./dto/create-academic-year.dto");
const update_academic_year_dto_1 = require("./dto/update-academic-year.dto");
const create_class_dto_1 = require("./dto/create-class.dto");
const update_class_dto_1 = require("./dto/update-class.dto");
const create_class_section_dto_1 = require("./dto/create-class-section.dto");
const update_class_section_dto_1 = require("./dto/update-class-section.dto");
const create_subject_dto_1 = require("./dto/create-subject.dto");
const update_subject_dto_1 = require("./dto/update-subject.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const role_enum_1 = require("../auth/enums/role.enum");
let AcademicsController = class AcademicsController {
    academicsService;
    constructor(academicsService) {
        this.academicsService = academicsService;
    }
    async createAcademicYear(createDto) {
        return await this.academicsService.createAcademicYear(createDto);
    }
    async findAllAcademicYears(tenantId, schoolId, isCurrent, isActive) {
        const filters = {};
        if (tenantId)
            filters.tenantId = tenantId;
        if (schoolId)
            filters.schoolId = schoolId;
        if (isCurrent !== undefined)
            filters.isCurrent = isCurrent === 'true';
        if (isActive !== undefined)
            filters.isActive = isActive === 'true';
        return await this.academicsService.findAllAcademicYears(filters);
    }
    async findOneAcademicYear(id) {
        return await this.academicsService.findOneAcademicYear(id);
    }
    async getCurrentAcademicYear(schoolId) {
        return await this.academicsService.getCurrentAcademicYear(schoolId);
    }
    async updateAcademicYear(id, updateDto) {
        return await this.academicsService.updateAcademicYear(id, updateDto);
    }
    async removeAcademicYear(id) {
        return await this.academicsService.removeAcademicYear(id);
    }
    async setCurrentAcademicYear(id) {
        return await this.academicsService.setCurrentAcademicYear(id);
    }
    async getAcademicYearStatistics(id) {
        return await this.academicsService.getAcademicYearStatistics(id);
    }
    async createClass(createDto) {
        return await this.academicsService.createClass(createDto);
    }
    async findAllClasses(tenantId, schoolId, academicYearId, isActive, search) {
        const filters = {};
        if (tenantId)
            filters.tenantId = tenantId;
        if (schoolId)
            filters.schoolId = schoolId;
        if (academicYearId)
            filters.academicYearId = academicYearId;
        if (isActive !== undefined)
            filters.isActive = isActive === 'true';
        if (search)
            filters.search = search;
        return await this.academicsService.findAllClasses(filters);
    }
    async findOneClass(id) {
        return await this.academicsService.findOneClass(id);
    }
    async findClassesByAcademicYear(academicYearId) {
        return await this.academicsService.findClassesByAcademicYear(academicYearId);
    }
    async updateClass(id, updateDto) {
        return await this.academicsService.updateClass(id, updateDto);
    }
    async removeClass(id) {
        return await this.academicsService.removeClass(id);
    }
    async toggleClassStatus(id, isActive) {
        return await this.academicsService.toggleClassStatus(id, isActive);
    }
    async getClassStatistics(id) {
        return await this.academicsService.getClassStatistics(id);
    }
    async createClassSection(createDto) {
        return await this.academicsService.createClassSection(createDto);
    }
    async findAllClassSections(tenantId, schoolId, classId, isActive) {
        const filters = {};
        if (tenantId)
            filters.tenantId = tenantId;
        if (schoolId)
            filters.schoolId = schoolId;
        if (classId)
            filters.classId = classId;
        if (isActive !== undefined)
            filters.isActive = isActive === 'true';
        return await this.academicsService.findAllClassSections(filters);
    }
    async findOneClassSection(id) {
        return await this.academicsService.findOneClassSection(id);
    }
    async findSectionsByClass(classId) {
        return await this.academicsService.findSectionsByClass(classId);
    }
    async updateClassSection(id, updateDto) {
        return await this.academicsService.updateClassSection(id, updateDto);
    }
    async removeClassSection(id) {
        return await this.academicsService.removeClassSection(id);
    }
    async toggleClassSectionStatus(id, isActive) {
        return await this.academicsService.toggleClassSectionStatus(id, isActive);
    }
    async createSubject(createDto) {
        return await this.academicsService.createSubject(createDto);
    }
    async findAllSubjects(tenantId, schoolId, classId, type, category, isActive, search) {
        const filters = {};
        if (tenantId)
            filters.tenantId = tenantId;
        if (schoolId)
            filters.schoolId = schoolId;
        if (classId)
            filters.classId = classId;
        if (type)
            filters.type = type;
        if (category)
            filters.category = category;
        if (isActive !== undefined)
            filters.isActive = isActive === 'true';
        if (search)
            filters.search = search;
        return await this.academicsService.findAllSubjects(filters);
    }
    async findOneSubject(id) {
        return await this.academicsService.findOneSubject(id);
    }
    async findSubjectsByClass(classId) {
        return await this.academicsService.findSubjectsByClass(classId);
    }
    async updateSubject(id, updateDto) {
        return await this.academicsService.updateSubject(id, updateDto);
    }
    async removeSubject(id) {
        return await this.academicsService.removeSubject(id);
    }
    async toggleSubjectStatus(id, isActive) {
        return await this.academicsService.toggleSubjectStatus(id, isActive);
    }
};
exports.AcademicsController = AcademicsController;
__decorate([
    (0, common_1.Post)('academic-years'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_academic_year_dto_1.CreateAcademicYearDto]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "createAcademicYear", null);
__decorate([
    (0, common_1.Get)('academic-years'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('schoolId')),
    __param(2, (0, common_1.Query)('isCurrent')),
    __param(3, (0, common_1.Query)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findAllAcademicYears", null);
__decorate([
    (0, common_1.Get)('academic-years/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findOneAcademicYear", null);
__decorate([
    (0, common_1.Get)('schools/:schoolId/academic-years/current'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Param)('schoolId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "getCurrentAcademicYear", null);
__decorate([
    (0, common_1.Patch)('academic-years/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_academic_year_dto_1.UpdateAcademicYearDto]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "updateAcademicYear", null);
__decorate([
    (0, common_1.Delete)('academic-years/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "removeAcademicYear", null);
__decorate([
    (0, common_1.Post)('academic-years/:id/set-current'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "setCurrentAcademicYear", null);
__decorate([
    (0, common_1.Get)('academic-years/:id/statistics'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "getAcademicYearStatistics", null);
__decorate([
    (0, common_1.Post)('classes'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_class_dto_1.CreateClassDto]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "createClass", null);
__decorate([
    (0, common_1.Get)('classes'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('schoolId')),
    __param(2, (0, common_1.Query)('academicYearId')),
    __param(3, (0, common_1.Query)('isActive')),
    __param(4, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findAllClasses", null);
__decorate([
    (0, common_1.Get)('classes/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findOneClass", null);
__decorate([
    (0, common_1.Get)('academic-years/:academicYearId/classes'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Param)('academicYearId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findClassesByAcademicYear", null);
__decorate([
    (0, common_1.Patch)('classes/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_class_dto_1.UpdateClassDto]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "updateClass", null);
__decorate([
    (0, common_1.Delete)('classes/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "removeClass", null);
__decorate([
    (0, common_1.Patch)('classes/:id/status'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "toggleClassStatus", null);
__decorate([
    (0, common_1.Get)('classes/:id/statistics'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "getClassStatistics", null);
__decorate([
    (0, common_1.Post)('class-sections'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_class_section_dto_1.CreateClassSectionDto]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "createClassSection", null);
__decorate([
    (0, common_1.Get)('class-sections'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('schoolId')),
    __param(2, (0, common_1.Query)('classId')),
    __param(3, (0, common_1.Query)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findAllClassSections", null);
__decorate([
    (0, common_1.Get)('class-sections/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findOneClassSection", null);
__decorate([
    (0, common_1.Get)('classes/:classId/sections'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Param)('classId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findSectionsByClass", null);
__decorate([
    (0, common_1.Patch)('class-sections/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_class_section_dto_1.UpdateClassSectionDto]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "updateClassSection", null);
__decorate([
    (0, common_1.Delete)('class-sections/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "removeClassSection", null);
__decorate([
    (0, common_1.Patch)('class-sections/:id/status'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "toggleClassSectionStatus", null);
__decorate([
    (0, common_1.Post)('subjects'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.HEAD_TEACHER),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_subject_dto_1.CreateSubjectDto]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "createSubject", null);
__decorate([
    (0, common_1.Get)('subjects'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('schoolId')),
    __param(2, (0, common_1.Query)('classId')),
    __param(3, (0, common_1.Query)('type')),
    __param(4, (0, common_1.Query)('category')),
    __param(5, (0, common_1.Query)('isActive')),
    __param(6, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findAllSubjects", null);
__decorate([
    (0, common_1.Get)('subjects/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findOneSubject", null);
__decorate([
    (0, common_1.Get)('classes/:classId/subjects'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Param)('classId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "findSubjectsByClass", null);
__decorate([
    (0, common_1.Patch)('subjects/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.HEAD_TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_subject_dto_1.UpdateSubjectDto]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "updateSubject", null);
__decorate([
    (0, common_1.Delete)('subjects/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "removeSubject", null);
__decorate([
    (0, common_1.Patch)('subjects/:id/status'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], AcademicsController.prototype, "toggleSubjectStatus", null);
exports.AcademicsController = AcademicsController = __decorate([
    (0, common_1.Controller)('academics'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [academics_service_1.AcademicsService])
], AcademicsController);
//# sourceMappingURL=academics.controller.js.map