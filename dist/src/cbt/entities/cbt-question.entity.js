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
exports.CbtQuestion = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const cbt_exam_entity_1 = require("./cbt-exam.entity");
const cbt_question_option_entity_1 = require("./cbt-question-option.entity");
const question_type_enum_1 = require("../enums/question-type.enum");
const difficulty_level_enum_1 = require("../enums/difficulty-level.enum");
let CbtQuestion = class CbtQuestion extends tenant_base_entity_1.TenantBaseEntity {
    question;
    description;
    type;
    difficulty;
    marks;
    negativeMarks;
    mediaFiles;
    correctAnswers;
    explanation;
    tags;
    order;
    isActive;
    cbtExam;
    options;
};
exports.CbtQuestion = CbtQuestion;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], CbtQuestion.prototype, "cbtExamId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], CbtQuestion.prototype, "question", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], CbtQuestion.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: question_type_enum_1.QuestionType,
    }),
    __metadata("design:type", String)
], CbtQuestion.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: difficulty_level_enum_1.DifficultyLevel,
        default: difficulty_level_enum_1.DifficultyLevel.MEDIUM,
    }),
    __metadata("design:type", String)
], CbtQuestion.prototype, "difficulty", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], CbtQuestion.prototype, "marks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], CbtQuestion.prototype, "negativeMarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], CbtQuestion.prototype, "mediaFiles", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], CbtQuestion.prototype, "correctAnswers", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], CbtQuestion.prototype, "explanation", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], CbtQuestion.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CbtQuestion.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], CbtQuestion.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cbt_exam_entity_1.CbtExam, (cbtExam) => cbtExam.questions),
    (0, typeorm_1.JoinColumn)({ name: 'cbtExamId' }),
    __metadata("design:type", cbt_exam_entity_1.CbtExam)
], CbtQuestion.prototype, "cbtExam", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => cbt_question_option_entity_1.CbtQuestionOption, (option) => option.question),
    __metadata("design:type", Array)
], CbtQuestion.prototype, "options", void 0);
exports.CbtQuestion = CbtQuestion = __decorate([
    (0, typeorm_1.Entity)('cbt_questions')
], CbtQuestion);
//# sourceMappingURL=cbt-question.entity.js.map