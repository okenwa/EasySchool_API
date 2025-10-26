import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { User } from '../../auth/entities/user.entity';
import { Department } from './department.entity';
import { StaffStatus } from '../enums/staff-status.enum';
import { EmploymentType } from '../enums/employment-type.enum';
import { StaffDocument } from './staff-document.entity';
import { StaffLeave } from './staff-leave.entity';
import { StaffSalary } from './staff-salary.entity';
export declare class Staff extends TenantBaseEntity {
    userId: string;
    employeeId: string;
    joiningDate: Date;
    leavingDate: Date;
    status: StaffStatus;
    employmentType: EmploymentType;
    departmentId: string;
    designation: string;
    jobTitle: string;
    basicSalary: number;
    grossSalary: number;
    allowances: {
        housing?: number;
        transport?: number;
        medical?: number;
        other?: number;
    };
    deductions: {
        tax?: number;
        insurance?: number;
        providentFund?: number;
        other?: number;
    };
    bankName: string;
    bankAccountNumber: string;
    bankIFSCCode: string;
    panNumber: string;
    aadharNumber: string;
    esiNumber: string;
    pfNumber: string;
    totalLeaves: number;
    usedLeaves: number;
    qualifications: {
        degree: string;
        institution: string;
        year: number;
        grade?: string;
    }[];
    experience: {
        organization: string;
        position: string;
        startDate: Date;
        endDate?: Date;
        description?: string;
    }[];
    skills: string[];
    certifications: {
        name: string;
        issuer: string;
        date: Date;
        expiryDate?: Date;
    }[];
    emergencyContacts: {
        name: string;
        relationship: string;
        phone: string;
        email?: string;
    }[];
    workSchedule: {
        workingDays: string[];
        workingHours: {
            start: string;
            end: string;
        };
        breakDuration: number;
    };
    user: User;
    department: Department;
    documents: StaffDocument[];
    leaves: StaffLeave[];
    salaries: StaffSalary[];
}
