import { FinanceService } from './finance.service';
import { CreateFeeStructureDto } from './dto/create-fee-structure.dto';
import { UpdateFeeStructureDto } from './dto/update-fee-structure.dto';
import { CreateFeeComponentDto } from './dto/create-fee-component.dto';
import { UpdateFeeComponentDto } from './dto/update-fee-component.dto';
import { CreateStudentFeeDto } from './dto/create-student-fee.dto';
import { UpdateStudentFeeDto } from './dto/update-student-fee.dto';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { FeeStatus } from './enums/fee-status.enum';
import { PaymentStatus } from './enums/payment-status.enum';
export declare class FinanceController {
    private readonly financeService;
    constructor(financeService: FinanceService);
    createFeeStructure(createDto: CreateFeeStructureDto): Promise<import("./entities/fee-structure.entity").FeeStructure>;
    findAllFeeStructures(tenantId?: string, schoolId?: string, academicYearId?: string, classId?: string, isActive?: string): Promise<import("./entities/fee-structure.entity").FeeStructure[]>;
    findOneFeeStructure(id: string): Promise<import("./entities/fee-structure.entity").FeeStructure>;
    updateFeeStructure(id: string, updateDto: UpdateFeeStructureDto): Promise<import("./entities/fee-structure.entity").FeeStructure>;
    removeFeeStructure(id: string): Promise<void>;
    getFeeStructureTotal(id: string): Promise<{
        total: number;
    }>;
    createFeeComponent(createDto: CreateFeeComponentDto): Promise<import("./entities/fee-component.entity").FeeComponent>;
    findAllFeeComponents(tenantId?: string, schoolId?: string, feeStructureId?: string, type?: string, isMandatory?: string): Promise<import("./entities/fee-component.entity").FeeComponent[]>;
    findOneFeeComponent(id: string): Promise<import("./entities/fee-component.entity").FeeComponent>;
    findComponentsByFeeStructure(feeStructureId: string): Promise<import("./entities/fee-component.entity").FeeComponent[]>;
    updateFeeComponent(id: string, updateDto: UpdateFeeComponentDto): Promise<import("./entities/fee-component.entity").FeeComponent>;
    removeFeeComponent(id: string): Promise<void>;
    createStudentFee(createDto: CreateStudentFeeDto): Promise<import("./entities/student-fee.entity").StudentFee>;
    findAllStudentFees(tenantId?: string, schoolId?: string, studentId?: string, feeStructureId?: string, status?: FeeStatus): Promise<import("./entities/student-fee.entity").StudentFee[]>;
    findOneStudentFee(id: string): Promise<import("./entities/student-fee.entity").StudentFee>;
    findStudentFeesByStudent(studentId: string): Promise<import("./entities/student-fee.entity").StudentFee[]>;
    updateStudentFee(id: string, updateDto: UpdateStudentFeeDto): Promise<import("./entities/student-fee.entity").StudentFee>;
    applyDiscount(id: string, body: {
        discountAmount: number;
        reason: string;
        approvedBy: string;
    }): Promise<import("./entities/student-fee.entity").StudentFee>;
    applyWaiver(id: string, body: {
        waiverAmount: number;
        reason: string;
        approvedBy: string;
    }): Promise<import("./entities/student-fee.entity").StudentFee>;
    markAsOverdue(id: string): Promise<import("./entities/student-fee.entity").StudentFee>;
    createPayment(createDto: CreatePaymentDto): Promise<import("./entities/payment.entity").Payment>;
    findAllPayments(tenantId?: string, schoolId?: string, studentId?: string, studentFeeId?: string, status?: PaymentStatus, method?: string): Promise<import("./entities/payment.entity").Payment[]>;
    findOnePayment(id: string): Promise<import("./entities/payment.entity").Payment>;
    findPaymentsByStudent(studentId: string): Promise<import("./entities/payment.entity").Payment[]>;
    findPaymentsByStudentFee(studentFeeId: string): Promise<import("./entities/payment.entity").Payment[]>;
    updatePayment(id: string, updateDto: UpdatePaymentDto): Promise<import("./entities/payment.entity").Payment>;
    processPayment(id: string, body: {
        successful: boolean;
        failureReason?: string;
    }): Promise<import("./entities/payment.entity").Payment>;
    refundPayment(id: string, body: {
        refundAmount: number;
        reason: string;
    }): Promise<import("./entities/payment.entity").Payment>;
    getFinancialSummary(schoolId: string, academicYearId?: string): Promise<{
        totalCollected: number;
        totalPending: number;
        totalOverdue: number;
        totalWaivers: number;
        totalDiscounts: number;
    }>;
}
