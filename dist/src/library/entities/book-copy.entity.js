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
exports.BookCopy = void 0;
const typeorm_1 = require("typeorm");
const tenant_base_entity_1 = require("../../common/entities/tenant-base.entity");
const book_entity_1 = require("./book.entity");
const book_loan_entity_1 = require("./book-loan.entity");
const book_status_enum_1 = require("../enums/book-status.enum");
let BookCopy = class BookCopy extends tenant_base_entity_1.TenantBaseEntity {
    barcode;
    callNumber;
    status;
    acquisitionDate;
    cost;
    location;
    shelf;
    notes;
    isReference;
    condition;
    maintenanceHistory;
    book;
    loans;
};
exports.BookCopy = BookCopy;
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], BookCopy.prototype, "bookId", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], BookCopy.prototype, "barcode", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], BookCopy.prototype, "callNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: book_status_enum_1.BookStatus,
        default: book_status_enum_1.BookStatus.AVAILABLE,
    }),
    __metadata("design:type", String)
], BookCopy.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], BookCopy.prototype, "acquisitionDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], BookCopy.prototype, "cost", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], BookCopy.prototype, "location", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], BookCopy.prototype, "shelf", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], BookCopy.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], BookCopy.prototype, "isReference", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], BookCopy.prototype, "condition", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], BookCopy.prototype, "maintenanceHistory", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => book_entity_1.Book, (book) => book.copies),
    (0, typeorm_1.JoinColumn)({ name: 'bookId' }),
    __metadata("design:type", book_entity_1.Book)
], BookCopy.prototype, "book", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => book_loan_entity_1.BookLoan, (loan) => loan.bookCopy),
    __metadata("design:type", Array)
], BookCopy.prototype, "loans", void 0);
exports.BookCopy = BookCopy = __decorate([
    (0, typeorm_1.Entity)('book_copies')
], BookCopy);
//# sourceMappingURL=book-copy.entity.js.map