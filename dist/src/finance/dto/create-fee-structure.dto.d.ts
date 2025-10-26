export declare class CreateFeeStructureDto {
    tenantId: string;
    schoolId: string;
    academicYearId: string;
    classId: string;
    name: string;
    description?: string;
    settings?: {
        allowInstallments?: boolean;
        installmentCount?: number;
        lateFeePercentage?: number;
        gracePeriod?: number;
        refundPolicy?: string;
    };
}
