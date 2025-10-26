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
exports.CbtQuestionOption = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const cbt_question_entity_1 = require("./cbt-question.entity");
let CbtQuestionOption = class CbtQuestionOption extends tenant_base_entity_1.TenantBaseEntity {
    text;
    description;
    isCorrect;
    mediaFiles;
    order;
    question;
};
exports.CbtQuestionOption = CbtQuestionOption;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], CbtQuestionOption.prototype, "questionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], CbtQuestionOption.prototype, "text", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], CbtQuestionOption.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], CbtQuestionOption.prototype, "isCorrect", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], CbtQuestionOption.prototype, "mediaFiles", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CbtQuestionOption.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cbt_question_entity_1.CbtQuestion, (question) => question.options),
    (0, typeorm_1.JoinColumn)({ name: 'questionId' }),
    __metadata("design:type", cbt_question_entity_1.CbtQuestion)
], CbtQuestionOption.prototype, "question", void 0);
exports.CbtQuestionOption = CbtQuestionOption = __decorate([
    (0, typeorm_1.Entity)('cbt_question_options')
], CbtQuestionOption);
//# sourceMappingURL=cbt-question-option.entity.js.map