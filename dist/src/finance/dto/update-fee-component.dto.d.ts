import { CreateFeeComponentDto } from './create-fee-component.dto';
declare const UpdateFeeComponentDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateFeeComponentDto, "tenantId" | "schoolId" | "feeStructureId">>>;
export declare class UpdateFeeComponentDto extends UpdateFeeComponentDto_base {
}
export {};
