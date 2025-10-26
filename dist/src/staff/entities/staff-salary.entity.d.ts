import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Staff } from './staff.entity';
export declare class StaffSalary extends TenantBaseEntity {
    staffId: string;
    payPeriodStart: Date;
    payPeriodEnd: Date;
    basicSalary: number;
    allowances: number;
    overtime: number;
    bonuses: number;
    deductions: number;
    grossSalary: number;
    netSalary: number;
    salaryBreakdown: {
        component: string;
        amount: number;
        type: 'earning' | 'deduction';
    }[];
    isPaid: boolean;
    paidAt: Date;
    paymentMethod: string;
    transactionReference: string;
    payslipData: {
        fileName: string;
        filePath: string;
        generatedAt: Date;
    };
    notes: string;
    staff: Staff;
}
