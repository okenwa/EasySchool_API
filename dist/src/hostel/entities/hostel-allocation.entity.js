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
exports.HostelAllocation = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const hostel_entity_1 = require("./hostel.entity");
const hostel_room_entity_1 = require("./hostel-room.entity");
const student_entity_1 = require("../../sis/entities/student.entity");
const staff_entity_1 = require("../../staff/entities/staff.entity");
const allocation_status_enum_1 = require("../enums/allocation-status.enum");
let HostelAllocation = class HostelAllocation extends tenant_base_entity_1.TenantBaseEntity {
    allocationDate;
    deallocationDate;
    status;
    monthlyRent;
    securityDeposit;
    paidAmount;
    pendingAmount;
    allocatedBy;
    deallocatedBy;
    reason;
    notes;
    paymentHistory;
    maintenanceRequests;
    violations;
    hostel;
    room;
    student;
    staff;
};
exports.HostelAllocation = HostelAllocation;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], HostelAllocation.prototype, "hostelId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], HostelAllocation.prototype, "roomId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], HostelAllocation.prototype, "studentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], HostelAllocation.prototype, "staffId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], HostelAllocation.prototype, "allocationDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], HostelAllocation.prototype, "deallocationDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: allocation_status_enum_1.AllocationStatus,
        default: allocation_status_enum_1.AllocationStatus.ACTIVE,
    }),
    __metadata("design:type", String)
], HostelAllocation.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], HostelAllocation.prototype, "monthlyRent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], HostelAllocation.prototype, "securityDeposit", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], HostelAllocation.prototype, "paidAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], HostelAllocation.prototype, "pendingAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], HostelAllocation.prototype, "allocatedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], HostelAllocation.prototype, "deallocatedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], HostelAllocation.prototype, "reason", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], HostelAllocation.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], HostelAllocation.prototype, "paymentHistory", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], HostelAllocation.prototype, "maintenanceRequests", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], HostelAllocation.prototype, "violations", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => hostel_entity_1.Hostel, (hostel) => hostel.rooms),
    (0, typeorm_1.JoinColumn)({ name: 'hostelId' }),
    __metadata("design:type", hostel_entity_1.Hostel)
], HostelAllocation.prototype, "hostel", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => hostel_room_entity_1.HostelRoom, (room) => room.allocations),
    (0, typeorm_1.JoinColumn)({ name: 'roomId' }),
    __metadata("design:type", hostel_room_entity_1.HostelRoom)
], HostelAllocation.prototype, "room", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => student_entity_1.Student, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'studentId' }),
    __metadata("design:type", student_entity_1.Student)
], HostelAllocation.prototype, "student", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => staff_entity_1.Staff, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'staffId' }),
    __metadata("design:type", staff_entity_1.Staff)
], HostelAllocation.prototype, "staff", void 0);
exports.HostelAllocation = HostelAllocation = __decorate([
    (0, typeorm_1.Entity)('hostel_allocations')
], HostelAllocation);
//# sourceMappingURL=hostel-allocation.entity.js.map