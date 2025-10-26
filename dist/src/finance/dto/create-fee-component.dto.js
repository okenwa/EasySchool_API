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
exports.CreateFeeComponentDto = void 0;
const class_validator_1 = require("class-validator");
const fee_type_enum_1 = require("../enums/fee-type.enum");
const payment_frequency_enum_1 = require("../enums/payment-frequency.enum");
class CreateFeeComponentDto {
    tenantId;
    schoolId;
    feeStructureId;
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
}
exports.CreateFeeComponentDto = CreateFeeComponentDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateFeeComponentDto.prototype, "tenantId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateFeeComponentDto.prototype, "schoolId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateFeeComponentDto.prototype, "feeStructureId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFeeComponentDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFeeComponentDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(fee_type_enum_1.FeeType),
    __metadata("design:type", String)
], CreateFeeComponentDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(payment_frequency_enum_1.PaymentFrequency),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFeeComponentDto.prototype, "frequency", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateFeeComponentDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFeeComponentDto.prototype, "discountPercentage", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFeeComponentDto.prototype, "discountAmount", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateFeeComponentDto.prototype, "isMandatory", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateFeeComponentDto.prototype, "isRefundable", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateFeeComponentDto.prototype, "isWaivable", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], CreateFeeComponentDto.prototype, "dueDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], CreateFeeComponentDto.prototype, "lateFeeStartDate", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFeeComponentDto.prototype, "lateFeePercentage", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateFeeComponentDto.prototype, "conditions", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFeeComponentDto.prototype, "order", void 0);
//# sourceMappingURL=create-fee-component.dto.js.map