import { CreateSubjectDto } from './create-subject.dto';
declare const UpdateSubjectDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateSubjectDto, "tenantId" | "schoolId" | "classId">>>;
export declare class UpdateSubjectDto extends UpdateSubjectDto_base {
    isActive?: boolean;
}
export {};
