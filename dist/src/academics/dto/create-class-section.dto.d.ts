export declare class CreateClassSectionDto {
    tenantId: string;
    schoolId: string;
    classId: string;
    name: string;
    shortName?: string;
    maxStudents?: number;
    settings?: {
        roomNumber?: string;
        capacity?: number;
        equipment?: string[];
    };
}
