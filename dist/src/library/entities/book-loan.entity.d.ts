import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { BookCopy } from './book-copy.entity';
import { Student } from '../../sis/entities/student.entity';
import { Staff } from '../../staff/entities/staff.entity';
import { LoanStatus } from '../enums/loan-status.enum';
export declare class BookLoan extends TenantBaseEntity {
    bookCopyId: string;
    studentId: string;
    staffId: string;
    borrowDate: Date;
    dueDate: Date;
    returnDate: Date;
    status: LoanStatus;
    fineAmount: number;
    renewalCount: number;
    lastRenewalDate: Date;
    borrowedBy: string;
    returnedBy: string;
    notes: string;
    reminders: {
        sentAt: Date;
        type: string;
        method: string;
    }[];
    bookCopy: BookCopy;
    student: Student;
    staff: Staff;
}
