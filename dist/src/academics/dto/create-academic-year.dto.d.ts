export declare class CreateAcademicYearDto {
    tenantId: string;
    schoolId: string;
    name: string;
    startDate: Date;
    endDate: Date;
    isCurrent?: boolean;
    terms?: {
        name: string;
        startDate: Date;
        endDate: Date;
        weightage: number;
    }[];
    holidays?: {
        name: string;
        date: Date;
        type: string;
    }[];
    settings?: {
        gradingSystem?: string;
        attendanceThreshold?: number;
        maxAbsenceDays?: number;
        workingDays?: number;
    };
}
