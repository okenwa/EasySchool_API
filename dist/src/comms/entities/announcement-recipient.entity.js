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
exports.AnnouncementRecipient = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const announcement_entity_1 = require("./announcement.entity");
const user_entity_1 = require("../../auth/entities/user.entity");
const recipient_status_enum_1 = require("../enums/recipient-status.enum");
let AnnouncementRecipient = class AnnouncementRecipient extends tenant_base_entity_1.TenantBaseEntity {
    status;
    sentAt;
    deliveredAt;
    readAt;
    acknowledgedAt;
    deliveryChannel;
    deliveryStatus;
    errorMessage;
    metadata;
    announcement;
    user;
};
exports.AnnouncementRecipient = AnnouncementRecipient;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], AnnouncementRecipient.prototype, "announcementId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], AnnouncementRecipient.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: recipient_status_enum_1.RecipientStatus,
        default: recipient_status_enum_1.RecipientStatus.SENT,
    }),
    __metadata("design:type", String)
], AnnouncementRecipient.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], AnnouncementRecipient.prototype, "sentAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], AnnouncementRecipient.prototype, "deliveredAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], AnnouncementRecipient.prototype, "readAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], AnnouncementRecipient.prototype, "acknowledgedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], AnnouncementRecipient.prototype, "deliveryChannel", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], AnnouncementRecipient.prototype, "deliveryStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], AnnouncementRecipient.prototype, "errorMessage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], AnnouncementRecipient.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => announcement_entity_1.Announcement, (announcement) => announcement.recipients),
    (0, typeorm_1.JoinColumn)({ name: 'announcementId' }),
    __metadata("design:type", announcement_entity_1.Announcement)
], AnnouncementRecipient.prototype, "announcement", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'userId' }),
    __metadata("design:type", user_entity_1.User)
], AnnouncementRecipient.prototype, "user", void 0);
exports.AnnouncementRecipient = AnnouncementRecipient = __decorate([
    (0, typeorm_1.Entity)('announcement_recipients')
], AnnouncementRecipient);
//# sourceMappingURL=announcement-recipient.entity.js.map