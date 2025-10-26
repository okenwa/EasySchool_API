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
exports.Hostel = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const hostel_room_entity_1 = require("./hostel-room.entity");
const hostel_fee_entity_1 = require("./hostel-fee.entity");
const hostel_status_enum_1 = require("../enums/hostel-status.enum");
let Hostel = class Hostel extends tenant_base_entity_1.TenantBaseEntity {
    name;
    description;
    address;
    contactNumber;
    wardenName;
    wardenContact;
    status;
    totalRooms;
    totalCapacity;
    currentOccupancy;
    facilities;
    rules;
    amenities;
    mealPlan;
    visitingHours;
    curfewTimings;
    monthlyFee;
    securityDeposit;
    additionalFees;
    images;
    rooms;
    fees;
};
exports.Hostel = Hostel;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Hostel.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Hostel.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Hostel.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Hostel.prototype, "contactNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Hostel.prototype, "wardenName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Hostel.prototype, "wardenContact", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: hostel_status_enum_1.HostelStatus,
        default: hostel_status_enum_1.HostelStatus.ACTIVE,
    }),
    __metadata("design:type", String)
], Hostel.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Hostel.prototype, "totalRooms", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Hostel.prototype, "totalCapacity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Hostel.prototype, "currentOccupancy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Hostel.prototype, "facilities", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Hostel.prototype, "rules", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Hostel.prototype, "amenities", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Hostel.prototype, "mealPlan", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Hostel.prototype, "visitingHours", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Hostel.prototype, "curfewTimings", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Hostel.prototype, "monthlyFee", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Hostel.prototype, "securityDeposit", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Hostel.prototype, "additionalFees", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Hostel.prototype, "images", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => hostel_room_entity_1.HostelRoom, (room) => room.hostel),
    __metadata("design:type", Array)
], Hostel.prototype, "rooms", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => hostel_fee_entity_1.HostelFee, (fee) => fee.hostel),
    __metadata("design:type", Array)
], Hostel.prototype, "fees", void 0);
exports.Hostel = Hostel = __decorate([
    (0, typeorm_1.Entity)('hostels')
], Hostel);
//# sourceMappingURL=hostel.entity.js.map