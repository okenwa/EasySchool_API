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
exports.BookLoan = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const book_copy_entity_1 = require("./book-copy.entity");
const student_entity_1 = require("../../sis/entities/student.entity");
const staff_entity_1 = require("../../staff/entities/staff.entity");
const loan_status_enum_1 = require("../enums/loan-status.enum");
let BookLoan = class BookLoan extends tenant_base_entity_1.TenantBaseEntity {
    borrowDate;
    dueDate;
    returnDate;
    status;
    fineAmount;
    renewalCount;
    lastRenewalDate;
    borrowedBy;
    returnedBy;
    notes;
    reminders;
    bookCopy;
    student;
    staff;
};
exports.BookLoan = BookLoan;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], BookLoan.prototype, "bookCopyId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], BookLoan.prototype, "studentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], BookLoan.prototype, "staffId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], BookLoan.prototype, "borrowDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], BookLoan.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], BookLoan.prototype, "returnDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: loan_status_enum_1.LoanStatus,
        default: loan_status_enum_1.LoanStatus.ACTIVE,
    }),
    __metadata("design:type", String)
], BookLoan.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], BookLoan.prototype, "fineAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], BookLoan.prototype, "renewalCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], BookLoan.prototype, "lastRenewalDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], BookLoan.prototype, "borrowedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], BookLoan.prototype, "returnedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], BookLoan.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], BookLoan.prototype, "reminders", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => book_copy_entity_1.BookCopy, (copy) => copy.loans),
    (0, typeorm_1.JoinColumn)({ name: 'bookCopyId' }),
    __metadata("design:type", book_copy_entity_1.BookCopy)
], BookLoan.prototype, "bookCopy", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => student_entity_1.Student, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'studentId' }),
    __metadata("design:type", student_entity_1.Student)
], BookLoan.prototype, "student", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => staff_entity_1.Staff, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'staffId' }),
    __metadata("design:type", staff_entity_1.Staff)
], BookLoan.prototype, "staff", void 0);
exports.BookLoan = BookLoan = __decorate([
    (0, typeorm_1.Entity)('book_loans')
], BookLoan);
//# sourceMappingURL=book-loan.entity.js.map