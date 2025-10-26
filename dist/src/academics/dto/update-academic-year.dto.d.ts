import { CreateAcademicYearDto } from './create-academic-year.dto';
declare const UpdateAcademicYearDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateAcademicYearDto, "tenantId" | "schoolId">>>;
export declare class UpdateAcademicYearDto extends UpdateAcademicYearDto_base {
    isActive?: boolean;
}
export {};
