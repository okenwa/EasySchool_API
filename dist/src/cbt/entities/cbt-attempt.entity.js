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
exports.CbtAttempt = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const cbt_exam_entity_1 = require("./cbt-exam.entity");
const student_entity_1 = require("../../sis/entities/student.entity");
const attempt_status_enum_1 = require("../enums/attempt-status.enum");
let CbtAttempt = class CbtAttempt extends tenant_base_entity_1.TenantBaseEntity {
    startTime;
    endTime;
    submittedAt;
    status;
    answers;
    totalQuestions;
    answeredQuestions;
    markedForReview;
    correctAnswers;
    wrongAnswers;
    skippedQuestions;
    marksObtained;
    totalMarks;
    percentage;
    isPassed;
    timeSpent;
    cheatingDetected;
    technicalIssues;
    ipAddress;
    userAgent;
    deviceInfo;
    cbtExam;
    student;
};
exports.CbtAttempt = CbtAttempt;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], CbtAttempt.prototype, "cbtExamId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], CbtAttempt.prototype, "studentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], CbtAttempt.prototype, "startTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], CbtAttempt.prototype, "endTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], CbtAttempt.prototype, "submittedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: attempt_status_enum_1.AttemptStatus,
        default: attempt_status_enum_1.AttemptStatus.IN_PROGRESS,
    }),
    __metadata("design:type", String)
], CbtAttempt.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], CbtAttempt.prototype, "answers", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CbtAttempt.prototype, "totalQuestions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CbtAttempt.prototype, "answeredQuestions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CbtAttempt.prototype, "markedForReview", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CbtAttempt.prototype, "correctAnswers", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CbtAttempt.prototype, "wrongAnswers", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CbtAttempt.prototype, "skippedQuestions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], CbtAttempt.prototype, "marksObtained", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], CbtAttempt.prototype, "totalMarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], CbtAttempt.prototype, "percentage", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], CbtAttempt.prototype, "isPassed", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], CbtAttempt.prototype, "timeSpent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], CbtAttempt.prototype, "cheatingDetected", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], CbtAttempt.prototype, "technicalIssues", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], CbtAttempt.prototype, "ipAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], CbtAttempt.prototype, "userAgent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], CbtAttempt.prototype, "deviceInfo", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cbt_exam_entity_1.CbtExam, (cbtExam) => cbtExam.attempts),
    (0, typeorm_1.JoinColumn)({ name: 'cbtExamId' }),
    __metadata("design:type", cbt_exam_entity_1.CbtExam)
], CbtAttempt.prototype, "cbtExam", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => student_entity_1.Student),
    (0, typeorm_1.JoinColumn)({ name: 'studentId' }),
    __metadata("design:type", student_entity_1.Student)
], CbtAttempt.prototype, "student", void 0);
exports.CbtAttempt = CbtAttempt = __decorate([
    (0, typeorm_1.Entity)('cbt_attempts')
], CbtAttempt);
//# sourceMappingURL=cbt-attempt.entity.js.map