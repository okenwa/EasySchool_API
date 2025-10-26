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
exports.CbtExam = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const exam_entity_1 = require("../../exams/entities/exam.entity");
const cbt_question_entity_1 = require("./cbt-question.entity");
const cbt_attempt_entity_1 = require("./cbt-attempt.entity");
const cbt_status_enum_1 = require("../enums/cbt-status.enum");
let CbtExam = class CbtExam extends tenant_base_entity_1.TenantBaseEntity {
    title;
    description;
    status;
    duration;
    totalQuestions;
    totalMarks;
    passMarks;
    startTime;
    endTime;
    allowMultipleAttempts;
    maxAttempts;
    shuffleQuestions;
    shuffleOptions;
    showCorrectAnswers;
    showResultsImmediately;
    accessControl;
    settings;
    instructions;
    exam;
    questions;
    attempts;
};
exports.CbtExam = CbtExam;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], CbtExam.prototype, "examId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CbtExam.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], CbtExam.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: cbt_status_enum_1.CbtStatus,
        default: cbt_status_enum_1.CbtStatus.DRAFT,
    }),
    __metadata("design:type", String)
], CbtExam.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], CbtExam.prototype, "duration", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], CbtExam.prototype, "totalQuestions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], CbtExam.prototype, "totalMarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], CbtExam.prototype, "passMarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], CbtExam.prototype, "startTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], CbtExam.prototype, "endTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], CbtExam.prototype, "allowMultipleAttempts", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 1 }),
    __metadata("design:type", Number)
], CbtExam.prototype, "maxAttempts", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], CbtExam.prototype, "shuffleQuestions", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], CbtExam.prototype, "shuffleOptions", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], CbtExam.prototype, "showCorrectAnswers", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], CbtExam.prototype, "showResultsImmediately", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], CbtExam.prototype, "accessControl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], CbtExam.prototype, "settings", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], CbtExam.prototype, "instructions", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => exam_entity_1.Exam),
    (0, typeorm_1.JoinColumn)({ name: 'examId' }),
    __metadata("design:type", exam_entity_1.Exam)
], CbtExam.prototype, "exam", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => cbt_question_entity_1.CbtQuestion, (question) => question.cbtExam),
    __metadata("design:type", Array)
], CbtExam.prototype, "questions", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => cbt_attempt_entity_1.CbtAttempt, (attempt) => attempt.cbtExam),
    __metadata("design:type", Array)
], CbtExam.prototype, "attempts", void 0);
exports.CbtExam = CbtExam = __decorate([
    (0, typeorm_1.Entity)('cbt_exams')
], CbtExam);
//# sourceMappingURL=cbt-exam.entity.js.map