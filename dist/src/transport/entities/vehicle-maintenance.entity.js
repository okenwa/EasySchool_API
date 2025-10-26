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
exports.VehicleMaintenance = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const vehicle_entity_1 = require("./vehicle.entity");
const maintenance_type_enum_1 = require("../enums/maintenance-type.enum");
const maintenance_status_enum_1 = require("../enums/maintenance-status.enum");
let VehicleMaintenance = class VehicleMaintenance extends tenant_base_entity_1.TenantBaseEntity {
    type;
    status;
    scheduledDate;
    completedDate;
    mileageAtService;
    cost;
    serviceProvider;
    serviceLocation;
    description;
    workPerformed;
    notes;
    performedBy;
    partsReplaced;
    fluidsChanged;
    nextServiceDue;
    nextServiceMileage;
    attachments;
    vehicle;
};
exports.VehicleMaintenance = VehicleMaintenance;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], VehicleMaintenance.prototype, "vehicleId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: maintenance_type_enum_1.MaintenanceType,
    }),
    __metadata("design:type", String)
], VehicleMaintenance.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: maintenance_status_enum_1.MaintenanceStatus,
        default: maintenance_status_enum_1.MaintenanceStatus.SCHEDULED,
    }),
    __metadata("design:type", String)
], VehicleMaintenance.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], VehicleMaintenance.prototype, "scheduledDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], VehicleMaintenance.prototype, "completedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 8, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], VehicleMaintenance.prototype, "mileageAtService", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], VehicleMaintenance.prototype, "cost", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], VehicleMaintenance.prototype, "serviceProvider", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], VehicleMaintenance.prototype, "serviceLocation", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], VehicleMaintenance.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], VehicleMaintenance.prototype, "workPerformed", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], VehicleMaintenance.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], VehicleMaintenance.prototype, "performedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], VehicleMaintenance.prototype, "partsReplaced", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], VehicleMaintenance.prototype, "fluidsChanged", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], VehicleMaintenance.prototype, "nextServiceDue", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 8, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], VehicleMaintenance.prototype, "nextServiceMileage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], VehicleMaintenance.prototype, "attachments", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => vehicle_entity_1.Vehicle, (vehicle) => vehicle.maintenanceRecords),
    (0, typeorm_1.JoinColumn)({ name: 'vehicleId' }),
    __metadata("design:type", vehicle_entity_1.Vehicle)
], VehicleMaintenance.prototype, "vehicle", void 0);
exports.VehicleMaintenance = VehicleMaintenance = __decorate([
    (0, typeorm_1.Entity)('vehicle_maintenance')
], VehicleMaintenance);
//# sourceMappingURL=vehicle-maintenance.entity.js.map