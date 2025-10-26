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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinanceService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const fee_structure_entity_1 = require("./entities/fee-structure.entity");
const fee_component_entity_1 = require("./entities/fee-component.entity");
const student_fee_entity_1 = require("./entities/student-fee.entity");
const payment_entity_1 = require("./entities/payment.entity");
const fee_status_enum_1 = require("./enums/fee-status.enum");
const payment_status_enum_1 = require("./enums/payment-status.enum");
let FinanceService = class FinanceService {
    feeStructureRepository;
    feeComponentRepository;
    studentFeeRepository;
    paymentRepository;
    constructor(feeStructureRepository, feeComponentRepository, studentFeeRepository, paymentRepository) {
        this.feeStructureRepository = feeStructureRepository;
        this.feeComponentRepository = feeComponentRepository;
        this.studentFeeRepository = studentFeeRepository;
        this.paymentRepository = paymentRepository;
    }
    async createFeeStructure(createDto) {
        if (!createDto.settings) {
            createDto.settings = {
                allowInstallments: true,
                installmentCount: 3,
                lateFeePercentage: 5,
                gracePeriod: 7,
                refundPolicy: 'No refund after 30 days',
            };
        }
        const feeStructure = this.feeStructureRepository.create(createDto);
        return await this.feeStructureRepository.save(feeStructure);
    }
    async findAllFeeStructures(filters) {
        const where = {};
        if (filters?.tenantId)
            where.tenantId = filters.tenantId;
        if (filters?.schoolId)
            where.schoolId = filters.schoolId;
        if (filters?.academicYearId)
            where.academicYearId = filters.academicYearId;
        if (filters?.classId)
            where.classId = filters.classId;
        if (filters?.isActive !== undefined)
            where.isActive = filters.isActive;
        return await this.feeStructureRepository.find({
            where,
            relations: ['academicYear', 'class', 'components'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOneFeeStructure(id) {
        const feeStructure = await this.feeStructureRepository.findOne({
            where: { id },
            relations: ['academicYear', 'class', 'components'],
        });
        if (!feeStructure) {
            throw new common_1.NotFoundException(`Fee structure with ID ${id} not found`);
        }
        return feeStructure;
    }
    async updateFeeStructure(id, updateDto) {
        const feeStructure = await this.findOneFeeStructure(id);
        Object.assign(feeStructure, updateDto);
        return await this.feeStructureRepository.save(feeStructure);
    }
    async removeFeeStructure(id) {
        const feeStructure = await this.findOneFeeStructure(id);
        await this.feeStructureRepository.softDelete(id);
    }
    async getFeeStructureTotal(id) {
        const feeStructure = await this.findOneFeeStructure(id);
        const components = feeStructure.components || [];
        return components.reduce((total, component) => {
            const amount = Number(component.amount);
            const discount = Number(component.discountAmount) || 0;
            return total + (amount - discount);
        }, 0);
    }
    async createFeeComponent(createDto) {
        await this.findOneFeeStructure(createDto.feeStructureId);
        const feeComponent = this.feeComponentRepository.create(createDto);
        return await this.feeComponentRepository.save(feeComponent);
    }
    async findAllFeeComponents(filters) {
        const where = {};
        if (filters?.tenantId)
            where.tenantId = filters.tenantId;
        if (filters?.schoolId)
            where.schoolId = filters.schoolId;
        if (filters?.feeStructureId)
            where.feeStructureId = filters.feeStructureId;
        if (filters?.type)
            where.type = filters.type;
        if (filters?.isMandatory !== undefined)
            where.isMandatory = filters.isMandatory;
        return await this.feeComponentRepository.find({
            where,
            relations: ['feeStructure'],
            order: { order: 'ASC', name: 'ASC' },
        });
    }
    async findOneFeeComponent(id) {
        const feeComponent = await this.feeComponentRepository.findOne({
            where: { id },
            relations: ['feeStructure'],
        });
        if (!feeComponent) {
            throw new common_1.NotFoundException(`Fee component with ID ${id} not found`);
        }
        return feeComponent;
    }
    async findComponentsByFeeStructure(feeStructureId) {
        return await this.feeComponentRepository.find({
            where: { feeStructureId },
            order: { order: 'ASC', name: 'ASC' },
        });
    }
    async updateFeeComponent(id, updateDto) {
        const feeComponent = await this.findOneFeeComponent(id);
        Object.assign(feeComponent, updateDto);
        return await this.feeComponentRepository.save(feeComponent);
    }
    async removeFeeComponent(id) {
        const feeComponent = await this.findOneFeeComponent(id);
        await this.feeComponentRepository.softDelete(id);
    }
    async createStudentFee(createDto) {
        const feeStructure = await this.findOneFeeStructure(createDto.feeStructureId);
        const existingFee = await this.studentFeeRepository.findOne({
            where: {
                studentId: createDto.studentId,
                feeStructureId: createDto.feeStructureId,
            },
        });
        if (existingFee) {
            throw new common_1.ConflictException('Student already has this fee structure assigned');
        }
        const pendingAmount = createDto.totalAmount - (createDto.discountAmount || 0) - (createDto.waiverAmount || 0);
        let installmentSchedule = undefined;
        if (createDto.allowInstallments && createDto.installmentCount && createDto.installmentCount > 1) {
            installmentSchedule = this.generateInstallmentSchedule(pendingAmount, createDto.installmentCount, new Date(createDto.dueDate));
        }
        const studentFee = this.studentFeeRepository.create({
            ...createDto,
            pendingAmount: pendingAmount,
            paidAmount: 0,
            lateFeeAmount: 0,
            status: fee_status_enum_1.FeeStatus.PENDING,
            installmentSchedule: installmentSchedule,
        });
        const savedStudentFee = await this.studentFeeRepository.save(studentFee);
        return Array.isArray(savedStudentFee) ? savedStudentFee[0] : savedStudentFee;
    }
    async findAllStudentFees(filters) {
        const where = {};
        if (filters?.tenantId)
            where.tenantId = filters.tenantId;
        if (filters?.schoolId)
            where.schoolId = filters.schoolId;
        if (filters?.studentId)
            where.studentId = filters.studentId;
        if (filters?.feeStructureId)
            where.feeStructureId = filters.feeStructureId;
        if (filters?.status)
            where.status = filters.status;
        return await this.studentFeeRepository.find({
            where,
            relations: ['student', 'feeStructure', 'payments'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOneStudentFee(id) {
        const studentFee = await this.studentFeeRepository.findOne({
            where: { id },
            relations: ['student', 'feeStructure', 'payments'],
        });
        if (!studentFee) {
            throw new common_1.NotFoundException(`Student fee with ID ${id} not found`);
        }
        return studentFee;
    }
    async findStudentFeesByStudent(studentId) {
        return await this.studentFeeRepository.find({
            where: { studentId },
            relations: ['feeStructure', 'payments'],
            order: { dueDate: 'ASC' },
        });
    }
    async updateStudentFee(id, updateDto) {
        const studentFee = await this.findOneStudentFee(id);
        Object.assign(studentFee, updateDto);
        if (updateDto.totalAmount || updateDto.discountAmount || updateDto.waiverAmount) {
            const totalAmount = updateDto.totalAmount || Number(studentFee.totalAmount);
            const paidAmount = Number(studentFee.paidAmount);
            const discountAmount = updateDto.discountAmount !== undefined ? updateDto.discountAmount : Number(studentFee.discountAmount);
            const waiverAmount = updateDto.waiverAmount !== undefined ? updateDto.waiverAmount : Number(studentFee.waiverAmount);
            studentFee.pendingAmount = totalAmount - paidAmount - discountAmount - waiverAmount;
        }
        return await this.studentFeeRepository.save(studentFee);
    }
    async applyDiscount(id, discountAmount, reason, approvedBy) {
        const studentFee = await this.findOneStudentFee(id);
        studentFee.discountAmount = Number(studentFee.discountAmount) + discountAmount;
        studentFee.pendingAmount = Number(studentFee.pendingAmount) - discountAmount;
        if (!studentFee.concessions) {
            studentFee.concessions = [];
        }
        studentFee.concessions.push({
            type: 'discount',
            amount: discountAmount,
            reason,
            approvedBy,
            approvedAt: new Date(),
        });
        return await this.studentFeeRepository.save(studentFee);
    }
    async applyWaiver(id, waiverAmount, reason, approvedBy) {
        const studentFee = await this.findOneStudentFee(id);
        studentFee.waiverAmount = Number(studentFee.waiverAmount) + waiverAmount;
        studentFee.pendingAmount = Number(studentFee.pendingAmount) - waiverAmount;
        if (!studentFee.concessions) {
            studentFee.concessions = [];
        }
        studentFee.concessions.push({
            type: 'waiver',
            amount: waiverAmount,
            reason,
            approvedBy,
            approvedAt: new Date(),
        });
        if (studentFee.pendingAmount <= 0) {
            studentFee.status = fee_status_enum_1.FeeStatus.WAIVED;
        }
        return await this.studentFeeRepository.save(studentFee);
    }
    async markAsOverdue(id) {
        const studentFee = await this.findOneStudentFee(id);
        if (studentFee.status === fee_status_enum_1.FeeStatus.PENDING || studentFee.status === fee_status_enum_1.FeeStatus.PARTIAL) {
            studentFee.status = fee_status_enum_1.FeeStatus.OVERDUE;
            return await this.studentFeeRepository.save(studentFee);
        }
        return studentFee;
    }
    async createPayment(createDto) {
        const studentFee = await this.findOneStudentFee(createDto.studentFeeId);
        if (createDto.amount <= 0) {
            throw new common_1.BadRequestException('Payment amount must be greater than zero');
        }
        if (createDto.amount > Number(studentFee.pendingAmount)) {
            throw new common_1.BadRequestException('Payment amount cannot exceed pending amount');
        }
        const receiptNumber = await this.generateReceiptNumber(createDto.tenantId);
        const payment = this.paymentRepository.create({
            ...createDto,
            status: createDto.status || payment_status_enum_1.PaymentStatus.SUCCESSFUL,
            receiptNumber,
            processedAt: new Date(),
        });
        const savedPayment = await this.paymentRepository.save(payment);
        if (payment.status === payment_status_enum_1.PaymentStatus.SUCCESSFUL) {
            await this.updateStudentFeeAfterPayment(createDto.studentFeeId, createDto.amount);
        }
        return savedPayment;
    }
    async findAllPayments(filters) {
        const where = {};
        if (filters?.tenantId)
            where.tenantId = filters.tenantId;
        if (filters?.schoolId)
            where.schoolId = filters.schoolId;
        if (filters?.studentId)
            where.studentId = filters.studentId;
        if (filters?.studentFeeId)
            where.studentFeeId = filters.studentFeeId;
        if (filters?.status)
            where.status = filters.status;
        if (filters?.method)
            where.method = filters.method;
        return await this.paymentRepository.find({
            where,
            relations: ['student', 'studentFee'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOnePayment(id) {
        const payment = await this.paymentRepository.findOne({
            where: { id },
            relations: ['student', 'studentFee'],
        });
        if (!payment) {
            throw new common_1.NotFoundException(`Payment with ID ${id} not found`);
        }
        return payment;
    }
    async findPaymentsByStudent(studentId) {
        return await this.paymentRepository.find({
            where: { studentId },
            relations: ['studentFee'],
            order: { createdAt: 'DESC' },
        });
    }
    async findPaymentsByStudentFee(studentFeeId) {
        return await this.paymentRepository.find({
            where: { studentFeeId },
            order: { createdAt: 'DESC' },
        });
    }
    async updatePayment(id, updateDto) {
        const payment = await this.findOnePayment(id);
        Object.assign(payment, updateDto);
        return await this.paymentRepository.save(payment);
    }
    async processPayment(id, successful, failureReason) {
        const payment = await this.findOnePayment(id);
        if (payment.status !== payment_status_enum_1.PaymentStatus.PENDING && payment.status !== payment_status_enum_1.PaymentStatus.PROCESSING) {
            throw new common_1.BadRequestException('Can only process pending or processing payments');
        }
        if (successful) {
            payment.status = payment_status_enum_1.PaymentStatus.SUCCESSFUL;
            payment.processedAt = new Date();
            await this.updateStudentFeeAfterPayment(payment.studentFeeId, Number(payment.amount));
        }
        else {
            payment.status = payment_status_enum_1.PaymentStatus.FAILED;
            payment.failedAt = new Date();
            payment.failureReason = failureReason || 'Payment processing failed';
        }
        return await this.paymentRepository.save(payment);
    }
    async refundPayment(id, refundAmount, reason) {
        const payment = await this.findOnePayment(id);
        if (payment.status !== payment_status_enum_1.PaymentStatus.SUCCESSFUL) {
            throw new common_1.BadRequestException('Can only refund successful payments');
        }
        if (refundAmount > Number(payment.amount)) {
            throw new common_1.BadRequestException('Refund amount cannot exceed payment amount');
        }
        if (refundAmount === Number(payment.amount)) {
            payment.status = payment_status_enum_1.PaymentStatus.REFUNDED;
        }
        else {
            payment.status = payment_status_enum_1.PaymentStatus.PARTIALLY_REFUNDED;
        }
        const studentFee = await this.findOneStudentFee(payment.studentFeeId);
        studentFee.paidAmount = Number(studentFee.paidAmount) - refundAmount;
        studentFee.pendingAmount = Number(studentFee.pendingAmount) + refundAmount;
        if (studentFee.paidAmount === 0) {
            studentFee.status = fee_status_enum_1.FeeStatus.PENDING;
        }
        else if (studentFee.pendingAmount > 0) {
            studentFee.status = fee_status_enum_1.FeeStatus.PARTIAL;
        }
        await this.studentFeeRepository.save(studentFee);
        return await this.paymentRepository.save(payment);
    }
    async updateStudentFeeAfterPayment(studentFeeId, amount) {
        const studentFee = await this.findOneStudentFee(studentFeeId);
        studentFee.paidAmount = Number(studentFee.paidAmount) + amount;
        studentFee.pendingAmount = Number(studentFee.pendingAmount) - amount;
        studentFee.lastPaymentDate = new Date();
        if (studentFee.pendingAmount <= 0) {
            studentFee.status = fee_status_enum_1.FeeStatus.PAID;
        }
        else if (studentFee.paidAmount > 0) {
            studentFee.status = fee_status_enum_1.FeeStatus.PARTIAL;
        }
        if (studentFee.installmentSchedule && studentFee.installmentSchedule.length > 0) {
            studentFee.paidInstallments = studentFee.paidInstallments + 1;
        }
        await this.studentFeeRepository.save(studentFee);
    }
    generateInstallmentSchedule(totalAmount, installmentCount, firstDueDate) {
        const installmentAmount = totalAmount / installmentCount;
        const schedule = [];
        for (let i = 0; i < installmentCount; i++) {
            const dueDate = new Date(firstDueDate);
            dueDate.setMonth(dueDate.getMonth() + i);
            schedule.push({
                installmentNumber: i + 1,
                amount: installmentAmount,
                dueDate,
                paidAmount: 0,
                status: 'pending',
            });
        }
        return schedule;
    }
    async generateReceiptNumber(tenantId) {
        const count = await this.paymentRepository.count({
            where: { tenantId },
        });
        const year = new Date().getFullYear();
        const paddedCount = String(count + 1).padStart(6, '0');
        return `RCP-${year}-${paddedCount}`;
    }
    async getFinancialSummary(schoolId, academicYearId) {
        const where = { schoolId };
        if (academicYearId) {
        }
        const studentFees = await this.studentFeeRepository.find({ where });
        const summary = {
            totalCollected: 0,
            totalPending: 0,
            totalOverdue: 0,
            totalWaivers: 0,
            totalDiscounts: 0,
        };
        for (const fee of studentFees) {
            summary.totalCollected += Number(fee.paidAmount);
            summary.totalPending += Number(fee.pendingAmount);
            summary.totalWaivers += Number(fee.waiverAmount);
            summary.totalDiscounts += Number(fee.discountAmount);
            if (fee.status === fee_status_enum_1.FeeStatus.OVERDUE) {
                summary.totalOverdue += Number(fee.pendingAmount);
            }
        }
        return summary;
    }
};
exports.FinanceService = FinanceService;
exports.FinanceService = FinanceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(fee_structure_entity_1.FeeStructure)),
    __param(1, (0, typeorm_1.InjectRepository)(fee_component_entity_1.FeeComponent)),
    __param(2, (0, typeorm_1.InjectRepository)(student_fee_entity_1.StudentFee)),
    __param(3, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], FinanceService);
//# sourceMappingURL=finance.service.js.map