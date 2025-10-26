import { CreateStudentFeeDto } from './create-student-fee.dto';
declare const UpdateStudentFeeDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateStudentFeeDto, "tenantId" | "schoolId" | "studentId" | "feeStructureId">>>;
export declare class UpdateStudentFeeDto extends UpdateStudentFeeDto_base {
}
export {};
