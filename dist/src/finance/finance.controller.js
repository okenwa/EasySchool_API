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
exports.FinanceController = void 0;
const common_1 = require("@nestjs/common");
const finance_service_1 = require("./finance.service");
const create_fee_structure_dto_1 = require("./dto/create-fee-structure.dto");
const update_fee_structure_dto_1 = require("./dto/update-fee-structure.dto");
const create_fee_component_dto_1 = require("./dto/create-fee-component.dto");
const update_fee_component_dto_1 = require("./dto/update-fee-component.dto");
const create_student_fee_dto_1 = require("./dto/create-student-fee.dto");
const update_student_fee_dto_1 = require("./dto/update-student-fee.dto");
const create_payment_dto_1 = require("./dto/create-payment.dto");
const update_payment_dto_1 = require("./dto/update-payment.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const role_enum_1 = require("../auth/enums/role.enum");
const fee_status_enum_1 = require("./enums/fee-status.enum");
const payment_status_enum_1 = require("./enums/payment-status.enum");
let FinanceController = class FinanceController {
    financeService;
    constructor(financeService) {
        this.financeService = financeService;
    }
    async createFeeStructure(createDto) {
        return await this.financeService.createFeeStructure(createDto);
    }
    async findAllFeeStructures(tenantId, schoolId, academicYearId, classId, isActive) {
        const filters = {};
        if (tenantId)
            filters.tenantId = tenantId;
        if (schoolId)
            filters.schoolId = schoolId;
        if (academicYearId)
            filters.academicYearId = academicYearId;
        if (classId)
            filters.classId = classId;
        if (isActive !== undefined)
            filters.isActive = isActive === 'true';
        return await this.financeService.findAllFeeStructures(filters);
    }
    async findOneFeeStructure(id) {
        return await this.financeService.findOneFeeStructure(id);
    }
    async updateFeeStructure(id, updateDto) {
        return await this.financeService.updateFeeStructure(id, updateDto);
    }
    async removeFeeStructure(id) {
        return await this.financeService.removeFeeStructure(id);
    }
    async getFeeStructureTotal(id) {
        const total = await this.financeService.getFeeStructureTotal(id);
        return { total };
    }
    async createFeeComponent(createDto) {
        return await this.financeService.createFeeComponent(createDto);
    }
    async findAllFeeComponents(tenantId, schoolId, feeStructureId, type, isMandatory) {
        const filters = {};
        if (tenantId)
            filters.tenantId = tenantId;
        if (schoolId)
            filters.schoolId = schoolId;
        if (feeStructureId)
            filters.feeStructureId = feeStructureId;
        if (type)
            filters.type = type;
        if (isMandatory !== undefined)
            filters.isMandatory = isMandatory === 'true';
        return await this.financeService.findAllFeeComponents(filters);
    }
    async findOneFeeComponent(id) {
        return await this.financeService.findOneFeeComponent(id);
    }
    async findComponentsByFeeStructure(feeStructureId) {
        return await this.financeService.findComponentsByFeeStructure(feeStructureId);
    }
    async updateFeeComponent(id, updateDto) {
        return await this.financeService.updateFeeComponent(id, updateDto);
    }
    async removeFeeComponent(id) {
        return await this.financeService.removeFeeComponent(id);
    }
    async createStudentFee(createDto) {
        return await this.financeService.createStudentFee(createDto);
    }
    async findAllStudentFees(tenantId, schoolId, studentId, feeStructureId, status) {
        const filters = {};
        if (tenantId)
            filters.tenantId = tenantId;
        if (schoolId)
            filters.schoolId = schoolId;
        if (studentId)
            filters.studentId = studentId;
        if (feeStructureId)
            filters.feeStructureId = feeStructureId;
        if (status)
            filters.status = status;
        return await this.financeService.findAllStudentFees(filters);
    }
    async findOneStudentFee(id) {
        return await this.financeService.findOneStudentFee(id);
    }
    async findStudentFeesByStudent(studentId) {
        return await this.financeService.findStudentFeesByStudent(studentId);
    }
    async updateStudentFee(id, updateDto) {
        return await this.financeService.updateStudentFee(id, updateDto);
    }
    async applyDiscount(id, body) {
        return await this.financeService.applyDiscount(id, body.discountAmount, body.reason, body.approvedBy);
    }
    async applyWaiver(id, body) {
        return await this.financeService.applyWaiver(id, body.waiverAmount, body.reason, body.approvedBy);
    }
    async markAsOverdue(id) {
        return await this.financeService.markAsOverdue(id);
    }
    async createPayment(createDto) {
        return await this.financeService.createPayment(createDto);
    }
    async findAllPayments(tenantId, schoolId, studentId, studentFeeId, status, method) {
        const filters = {};
        if (tenantId)
            filters.tenantId = tenantId;
        if (schoolId)
            filters.schoolId = schoolId;
        if (studentId)
            filters.studentId = studentId;
        if (studentFeeId)
            filters.studentFeeId = studentFeeId;
        if (status)
            filters.status = status;
        if (method)
            filters.method = method;
        return await this.financeService.findAllPayments(filters);
    }
    async findOnePayment(id) {
        return await this.financeService.findOnePayment(id);
    }
    async findPaymentsByStudent(studentId) {
        return await this.financeService.findPaymentsByStudent(studentId);
    }
    async findPaymentsByStudentFee(studentFeeId) {
        return await this.financeService.findPaymentsByStudentFee(studentFeeId);
    }
    async updatePayment(id, updateDto) {
        return await this.financeService.updatePayment(id, updateDto);
    }
    async processPayment(id, body) {
        return await this.financeService.processPayment(id, body.successful, body.failureReason);
    }
    async refundPayment(id, body) {
        return await this.financeService.refundPayment(id, body.refundAmount, body.reason);
    }
    async getFinancialSummary(schoolId, academicYearId) {
        return await this.financeService.getFinancialSummary(schoolId, academicYearId);
    }
};
exports.FinanceController = FinanceController;
__decorate([
    (0, common_1.Post)('fee-structures'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_fee_structure_dto_1.CreateFeeStructureDto]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "createFeeStructure", null);
__decorate([
    (0, common_1.Get)('fee-structures'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('schoolId')),
    __param(2, (0, common_1.Query)('academicYearId')),
    __param(3, (0, common_1.Query)('classId')),
    __param(4, (0, common_1.Query)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findAllFeeStructures", null);
__decorate([
    (0, common_1.Get)('fee-structures/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.TEACHER, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findOneFeeStructure", null);
__decorate([
    (0, common_1.Patch)('fee-structures/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_fee_structure_dto_1.UpdateFeeStructureDto]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "updateFeeStructure", null);
__decorate([
    (0, common_1.Delete)('fee-structures/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "removeFeeStructure", null);
__decorate([
    (0, common_1.Get)('fee-structures/:id/total'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "getFeeStructureTotal", null);
__decorate([
    (0, common_1.Post)('fee-components'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_fee_component_dto_1.CreateFeeComponentDto]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "createFeeComponent", null);
__decorate([
    (0, common_1.Get)('fee-components'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('schoolId')),
    __param(2, (0, common_1.Query)('feeStructureId')),
    __param(3, (0, common_1.Query)('type')),
    __param(4, (0, common_1.Query)('isMandatory')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findAllFeeComponents", null);
__decorate([
    (0, common_1.Get)('fee-components/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findOneFeeComponent", null);
__decorate([
    (0, common_1.Get)('fee-structures/:feeStructureId/components'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.TEACHER, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Param)('feeStructureId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findComponentsByFeeStructure", null);
__decorate([
    (0, common_1.Patch)('fee-components/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_fee_component_dto_1.UpdateFeeComponentDto]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "updateFeeComponent", null);
__decorate([
    (0, common_1.Delete)('fee-components/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "removeFeeComponent", null);
__decorate([
    (0, common_1.Post)('student-fees'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_student_fee_dto_1.CreateStudentFeeDto]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "createStudentFee", null);
__decorate([
    (0, common_1.Get)('student-fees'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('schoolId')),
    __param(2, (0, common_1.Query)('studentId')),
    __param(3, (0, common_1.Query)('feeStructureId')),
    __param(4, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findAllStudentFees", null);
__decorate([
    (0, common_1.Get)('student-fees/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.TEACHER, role_enum_1.Role.PARENT, role_enum_1.Role.STUDENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findOneStudentFee", null);
__decorate([
    (0, common_1.Get)('students/:studentId/fees'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.TEACHER, role_enum_1.Role.PARENT, role_enum_1.Role.STUDENT),
    __param(0, (0, common_1.Param)('studentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findStudentFeesByStudent", null);
__decorate([
    (0, common_1.Patch)('student-fees/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_student_fee_dto_1.UpdateStudentFeeDto]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "updateStudentFee", null);
__decorate([
    (0, common_1.Post)('student-fees/:id/discount'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "applyDiscount", null);
__decorate([
    (0, common_1.Post)('student-fees/:id/waiver'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "applyWaiver", null);
__decorate([
    (0, common_1.Post)('student-fees/:id/mark-overdue'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.ACCOUNTANT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "markAsOverdue", null);
__decorate([
    (0, common_1.Post)('payments'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.PARENT, role_enum_1.Role.STUDENT),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_payment_dto_1.CreatePaymentDto]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "createPayment", null);
__decorate([
    (0, common_1.Get)('payments'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('schoolId')),
    __param(2, (0, common_1.Query)('studentId')),
    __param(3, (0, common_1.Query)('studentFeeId')),
    __param(4, (0, common_1.Query)('status')),
    __param(5, (0, common_1.Query)('method')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findAllPayments", null);
__decorate([
    (0, common_1.Get)('payments/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.PARENT, role_enum_1.Role.STUDENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findOnePayment", null);
__decorate([
    (0, common_1.Get)('students/:studentId/payments'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.PARENT, role_enum_1.Role.STUDENT),
    __param(0, (0, common_1.Param)('studentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findPaymentsByStudent", null);
__decorate([
    (0, common_1.Get)('student-fees/:studentFeeId/payments'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT, role_enum_1.Role.PARENT, role_enum_1.Role.STUDENT),
    __param(0, (0, common_1.Param)('studentFeeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "findPaymentsByStudentFee", null);
__decorate([
    (0, common_1.Patch)('payments/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.ACCOUNTANT),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_payment_dto_1.UpdatePaymentDto]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "updatePayment", null);
__decorate([
    (0, common_1.Post)('payments/:id/process'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.ACCOUNTANT),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "processPayment", null);
__decorate([
    (0, common_1.Post)('payments/:id/refund'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "refundPayment", null);
__decorate([
    (0, common_1.Get)('schools/:schoolId/financial-summary'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.PRINCIPAL, role_enum_1.Role.ACCOUNTANT),
    __param(0, (0, common_1.Param)('schoolId')),
    __param(1, (0, common_1.Query)('academicYearId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], FinanceController.prototype, "getFinancialSummary", null);
exports.FinanceController = FinanceController = __decorate([
    (0, common_1.Controller)('finance'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [finance_service_1.FinanceService])
], FinanceController);
//# sourceMappingURL=finance.controller.js.map