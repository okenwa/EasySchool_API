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
exports.FeeComponent = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const fee_structure_entity_1 = require("./fee-structure.entity");
const fee_type_enum_1 = require("../enums/fee-type.enum");
const payment_frequency_enum_1 = require("../enums/payment-frequency.enum");
let FeeComponent = class FeeComponent extends tenant_base_entity_1.TenantBaseEntity {
    name;
    description;
    type;
    frequency;
    amount;
    discountPercentage;
    discountAmount;
    isMandatory;
    isRefundable;
    isWaivable;
    dueDate;
    lateFeeStartDate;
    lateFeePercentage;
    conditions;
    order;
    feeStructure;
};
exports.FeeComponent = FeeComponent;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], FeeComponent.prototype, "feeStructureId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], FeeComponent.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FeeComponent.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: fee_type_enum_1.FeeType,
    }),
    __metadata("design:type", String)
], FeeComponent.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: payment_frequency_enum_1.PaymentFrequency,
        default: payment_frequency_enum_1.PaymentFrequency.ANNUAL,
    }),
    __metadata("design:type", String)
], FeeComponent.prototype, "frequency", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], FeeComponent.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], FeeComponent.prototype, "discountPercentage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], FeeComponent.prototype, "discountAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], FeeComponent.prototype, "isMandatory", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], FeeComponent.prototype, "isRefundable", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], FeeComponent.prototype, "isWaivable", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], FeeComponent.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], FeeComponent.prototype, "lateFeeStartDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], FeeComponent.prototype, "lateFeePercentage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], FeeComponent.prototype, "conditions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], FeeComponent.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => fee_structure_entity_1.FeeStructure, (feeStructure) => feeStructure.components),
    (0, typeorm_1.JoinColumn)({ name: 'feeStructureId' }),
    __metadata("design:type", fee_structure_entity_1.FeeStructure)
], FeeComponent.prototype, "feeStructure", void 0);
exports.FeeComponent = FeeComponent = __decorate([
    (0, typeorm_1.Entity)('fee_components')
], FeeComponent);
//# sourceMappingURL=fee-component.entity.js.map