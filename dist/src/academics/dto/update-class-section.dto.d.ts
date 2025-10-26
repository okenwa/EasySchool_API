import { CreateClassSectionDto } from './create-class-section.dto';
declare const UpdateClassSectionDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateClassSectionDto, "tenantId" | "schoolId" | "classId">>>;
export declare class UpdateClassSectionDto extends UpdateClassSectionDto_base {
    isActive?: boolean;
}
export {};
