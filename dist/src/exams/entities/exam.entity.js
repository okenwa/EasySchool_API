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
exports.Exam = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const academic_year_entity_1 = require("../../academics/entities/academic-year.entity");
const class_entity_1 = require("../../academics/entities/class.entity");
const subject_entity_1 = require("../../academics/entities/subject.entity");
const exam_type_enum_1 = require("../enums/exam-type.enum");
const exam_status_enum_1 = require("../enums/exam-status.enum");
const exam_schedule_entity_1 = require("./exam-schedule.entity");
const exam_result_entity_1 = require("./exam-result.entity");
let Exam = class Exam extends tenant_base_entity_1.TenantBaseEntity {
    name;
    description;
    type;
    status;
    examDate;
    startTime;
    endTime;
    duration;
    totalMarks;
    passMarks;
    weightage;
    isCompulsory;
    allowRetake;
    instructions;
    questionPattern;
    gradingCriteria;
    settings;
    academicYear;
    class;
    subject;
    schedules;
    results;
};
exports.Exam = Exam;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Exam.prototype, "academicYearId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Exam.prototype, "classId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], Exam.prototype, "subjectId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Exam.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Exam.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: exam_type_enum_1.ExamType,
    }),
    __metadata("design:type", String)
], Exam.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: exam_status_enum_1.ExamStatus,
        default: exam_status_enum_1.ExamStatus.SCHEDULED,
    }),
    __metadata("design:type", String)
], Exam.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], Exam.prototype, "examDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time' }),
    __metadata("design:type", String)
], Exam.prototype, "startTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time' }),
    __metadata("design:type", String)
], Exam.prototype, "endTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Exam.prototype, "duration", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Exam.prototype, "totalMarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Exam.prototype, "passMarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Exam.prototype, "weightage", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Exam.prototype, "isCompulsory", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Exam.prototype, "allowRetake", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Exam.prototype, "instructions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Exam.prototype, "questionPattern", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Exam.prototype, "gradingCriteria", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Exam.prototype, "settings", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => academic_year_entity_1.AcademicYear),
    (0, typeorm_1.JoinColumn)({ name: 'academicYearId' }),
    __metadata("design:type", academic_year_entity_1.AcademicYear)
], Exam.prototype, "academicYear", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => class_entity_1.Class),
    (0, typeorm_1.JoinColumn)({ name: 'classId' }),
    __metadata("design:type", class_entity_1.Class)
], Exam.prototype, "class", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => subject_entity_1.Subject, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'subjectId' }),
    __metadata("design:type", subject_entity_1.Subject)
], Exam.prototype, "subject", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => exam_schedule_entity_1.ExamSchedule, (schedule) => schedule.exam),
    __metadata("design:type", Array)
], Exam.prototype, "schedules", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => exam_result_entity_1.ExamResult, (result) => result.exam),
    __metadata("design:type", Array)
], Exam.prototype, "results", void 0);
exports.Exam = Exam = __decorate([
    (0, typeorm_1.Entity)('exams')
], Exam);
//# sourceMappingURL=exam.entity.js.map