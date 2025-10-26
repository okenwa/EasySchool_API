import { CreateClassDto } from './create-class.dto';
declare const UpdateClassDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateClassDto, "tenantId" | "schoolId" | "academicYearId">>>;
export declare class UpdateClassDto extends UpdateClassDto_base {
    isActive?: boolean;
}
export {};
