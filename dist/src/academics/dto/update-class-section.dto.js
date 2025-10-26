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
exports.UpdateClassSectionDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_class_section_dto_1 = require("./create-class-section.dto");
const class_validator_1 = require("class-validator");
class UpdateClassSectionDto extends (0, mapped_types_1.PartialType)((0, mapped_types_1.OmitType)(create_class_section_dto_1.CreateClassSectionDto, ['tenantId', 'schoolId', 'classId'])) {
    isActive;
}
exports.UpdateClassSectionDto = UpdateClassSectionDto;
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateClassSectionDto.prototype, "isActive", void 0);
//# sourceMappingURL=update-class-section.dto.js.map