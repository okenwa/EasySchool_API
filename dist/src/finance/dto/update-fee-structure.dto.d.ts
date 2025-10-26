import { CreateFeeStructureDto } from './create-fee-structure.dto';
declare const UpdateFeeStructureDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateFeeStructureDto, "tenantId" | "schoolId" | "classId" | "academicYearId">>>;
export declare class UpdateFeeStructureDto extends UpdateFeeStructureDto_base {
    isActive?: boolean;
}
export {};
