import { CreateSchoolDto } from './create-school.dto';
declare const UpdateSchoolDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateSchoolDto, "tenantId">>>;
export declare class UpdateSchoolDto extends UpdateSchoolDto_base {
    isActive?: boolean;
}
export {};
