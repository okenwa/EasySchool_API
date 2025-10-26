import { CreatePaymentDto } from './create-payment.dto';
declare const UpdatePaymentDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreatePaymentDto, "tenantId" | "schoolId" | "studentId" | "studentFeeId">>>;
export declare class UpdatePaymentDto extends UpdatePaymentDto_base {
}
export {};
