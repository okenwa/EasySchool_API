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
exports.FeeStructure = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const academic_year_entity_1 = require("../../academics/entities/academic-year.entity");
const class_entity_1 = require("../../academics/entities/class.entity");
const fee_component_entity_1 = require("./fee-component.entity");
let FeeStructure = class FeeStructure extends tenant_base_entity_1.TenantBaseEntity {
    name;
    description;
    isActive;
    settings;
    academicYear;
    class;
    components;
};
exports.FeeStructure = FeeStructure;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], FeeStructure.prototype, "academicYearId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], FeeStructure.prototype, "classId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], FeeStructure.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FeeStructure.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], FeeStructure.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], FeeStructure.prototype, "settings", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => academic_year_entity_1.AcademicYear),
    (0, typeorm_1.JoinColumn)({ name: 'academicYearId' }),
    __metadata("design:type", academic_year_entity_1.AcademicYear)
], FeeStructure.prototype, "academicYear", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => class_entity_1.Class),
    (0, typeorm_1.JoinColumn)({ name: 'classId' }),
    __metadata("design:type", class_entity_1.Class)
], FeeStructure.prototype, "class", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => fee_component_entity_1.FeeComponent, (component) => component.feeStructure),
    __metadata("design:type", Array)
], FeeStructure.prototype, "components", void 0);
exports.FeeStructure = FeeStructure = __decorate([
    (0, typeorm_1.Entity)('fee_structures')
], FeeStructure);
//# sourceMappingURL=fee-structure.entity.js.map