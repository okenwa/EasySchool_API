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
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentFee = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const student_entity_1 = require("../../sis/entities/student.entity");
const fee_structure_entity_1 = require("./fee-structure.entity");
const payment_entity_1 = require("./payment.entity");
const fee_status_enum_1 = require("../enums/fee-status.enum");
let StudentFee = class StudentFee extends tenant_base_entity_1.TenantBaseEntity {
    status;
    totalAmount;
    paidAmount;
    pendingAmount;
    lateFeeAmount;
    discountAmount;
    waiverAmount;
    dueDate;
    lastPaymentDate;
    nextDueDate;
    allowInstallments;
    installmentCount;
    paidInstallments;
    installmentSchedule;
    feeBreakdown;
    concessions;
    reminders;
    student;
    feeStructure;
    payments;
};
exports.StudentFee = StudentFee;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], StudentFee.prototype, "studentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], StudentFee.prototype, "feeStructureId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: fee_status_enum_1.FeeStatus,
        default: fee_status_enum_1.FeeStatus.PENDING,
    }),
    __metadata("design:type", String)
], StudentFee.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], StudentFee.prototype, "totalAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], StudentFee.prototype, "paidAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], StudentFee.prototype, "pendingAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], StudentFee.prototype, "lateFeeAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], StudentFee.prototype, "discountAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], StudentFee.prototype, "waiverAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], StudentFee.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], StudentFee.prototype, "lastPaymentDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], StudentFee.prototype, "nextDueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], StudentFee.prototype, "allowInstallments", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 1 }),
    __metadata("design:type", Number)
], StudentFee.prototype, "installmentCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], StudentFee.prototype, "paidInstallments", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], StudentFee.prototype, "installmentSchedule", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], StudentFee.prototype, "feeBreakdown", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], StudentFee.prototype, "concessions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], StudentFee.prototype, "reminders", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => student_entity_1.Student),
    (0, typeorm_1.JoinColumn)({ name: 'studentId' }),
    __metadata("design:type", student_entity_1.Student)
], StudentFee.prototype, "student", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => fee_structure_entity_1.FeeStructure),
    (0, typeorm_1.JoinColumn)({ name: 'feeStructureId' }),
    __metadata("design:type", fee_structure_entity_1.FeeStructure)
], StudentFee.prototype, "feeStructure", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => payment_entity_1.Payment, (payment) => payment.studentFee),
    __metadata("design:type", Array)
], StudentFee.prototype, "payments", void 0);
exports.StudentFee = StudentFee = __decorate([
    (0, typeorm_1.Entity)('student_fees')
], StudentFee);
//# sourceMappingURL=student-fee.entity.js.map