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
exports.ExamSchedule = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const exam_entity_1 = require("./exam.entity");
const class_section_entity_1 = require("../../academics/entities/class-section.entity");
let ExamSchedule = class ExamSchedule extends tenant_base_entity_1.TenantBaseEntity {
    examDate;
    startTime;
    endTime;
    venue;
    invigilator;
    additionalInstructions;
    isActive;
    exam;
    section;
};
exports.ExamSchedule = ExamSchedule;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ExamSchedule.prototype, "examId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ExamSchedule.prototype, "sectionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], ExamSchedule.prototype, "examDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time' }),
    __metadata("design:type", String)
], ExamSchedule.prototype, "startTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time' }),
    __metadata("design:type", String)
], ExamSchedule.prototype, "endTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ExamSchedule.prototype, "venue", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ExamSchedule.prototype, "invigilator", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], ExamSchedule.prototype, "additionalInstructions", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], ExamSchedule.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => exam_entity_1.Exam, (exam) => exam.schedules),
    (0, typeorm_1.JoinColumn)({ name: 'examId' }),
    __metadata("design:type", exam_entity_1.Exam)
], ExamSchedule.prototype, "exam", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => class_section_entity_1.ClassSection),
    (0, typeorm_1.JoinColumn)({ name: 'sectionId' }),
    __metadata("design:type", class_section_entity_1.ClassSection)
], ExamSchedule.prototype, "section", void 0);
exports.ExamSchedule = ExamSchedule = __decorate([
    (0, typeorm_1.Entity)('exam_schedules')
], ExamSchedule);
//# sourceMappingURL=exam-schedule.entity.js.map