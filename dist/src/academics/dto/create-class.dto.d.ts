export declare class CreateClassDto {
    tenantId: string;
    schoolId: string;
    academicYearId: string;
    name: string;
    shortName?: string;
    description?: string;
    maxStudents?: number;
    fees?: number;
    gradeLevel?: {
        level: number;
        category: string;
    };
    requirements?: {
        minimumAge?: number;
        prerequisites?: string[];
        documents?: string[];
    };
    settings?: {
        attendanceRequired?: boolean;
        homeworkWeight?: number;
        examWeight?: number;
        projectWeight?: number;
    };
}
