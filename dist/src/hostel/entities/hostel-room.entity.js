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
exports.HostelRoom = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const hostel_entity_1 = require("./hostel.entity");
const hostel_allocation_entity_1 = require("./hostel-allocation.entity");
const room_type_enum_1 = require("../enums/room-type.enum");
const room_status_enum_1 = require("../enums/room-status.enum");
let HostelRoom = class HostelRoom extends tenant_base_entity_1.TenantBaseEntity {
    roomNumber;
    floor;
    type;
    capacity;
    currentOccupancy;
    status;
    monthlyRent;
    facilities;
    furniture;
    amenities;
    notes;
    maintenanceHistory;
    images;
    hostel;
    allocations;
};
exports.HostelRoom = HostelRoom;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], HostelRoom.prototype, "hostelId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], HostelRoom.prototype, "roomNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], HostelRoom.prototype, "floor", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: room_type_enum_1.RoomType,
        default: room_type_enum_1.RoomType.SINGLE,
    }),
    __metadata("design:type", String)
], HostelRoom.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 1 }),
    __metadata("design:type", Number)
], HostelRoom.prototype, "capacity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], HostelRoom.prototype, "currentOccupancy", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: room_status_enum_1.RoomStatus,
        default: room_status_enum_1.RoomStatus.AVAILABLE,
    }),
    __metadata("design:type", String)
], HostelRoom.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], HostelRoom.prototype, "monthlyRent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], HostelRoom.prototype, "facilities", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], HostelRoom.prototype, "furniture", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], HostelRoom.prototype, "amenities", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], HostelRoom.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], HostelRoom.prototype, "maintenanceHistory", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], HostelRoom.prototype, "images", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => hostel_entity_1.Hostel, (hostel) => hostel.rooms),
    (0, typeorm_1.JoinColumn)({ name: 'hostelId' }),
    __metadata("design:type", hostel_entity_1.Hostel)
], HostelRoom.prototype, "hostel", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => hostel_allocation_entity_1.HostelAllocation, (allocation) => allocation.room),
    __metadata("design:type", Array)
], HostelRoom.prototype, "allocations", void 0);
exports.HostelRoom = HostelRoom = __decorate([
    (0, typeorm_1.Entity)('hostel_rooms')
], HostelRoom);
//# sourceMappingURL=hostel-room.entity.js.map