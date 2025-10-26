export declare class CreateSchoolDto {
    tenantId: string;
    name: string;
    shortName?: string;
    motto?: string;
    logo?: string;
    address: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    phone?: string;
    email?: string;
    website?: string;
    principalName?: string;
    principalEmail?: string;
    principalPhone?: string;
    registrationNumber?: string;
    licenseNumber?: string;
    establishedDate?: Date;
    academicSettings?: {
        gradingSystem?: string;
        attendanceThreshold?: number;
        maxAbsenceDays?: number;
        examWeightage?: Record<string, number>;
    };
    feeSettings?: {
        currency?: string;
        lateFeePercentage?: number;
        gracePeriod?: number;
        installmentCount?: number;
    };
}
