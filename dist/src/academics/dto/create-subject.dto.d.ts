import { SubjectType } from '../enums/subject-type.enum';
import { SubjectCategory } from '../enums/subject-category.enum';
export declare class CreateSubjectDto {
    tenantId: string;
    schoolId: string;
    classId: string;
    name: string;
    shortName?: string;
    code?: string;
    description?: string;
    type?: SubjectType;
    category?: SubjectCategory;
    credits?: number;
    maxMarks?: number;
    passMarks?: number;
    gradingScale?: {
        grade: string;
        minMarks: number;
        maxMarks: number;
        points: number;
    }[];
    assessmentWeights?: {
        homework?: number;
        quiz?: number;
        midterm?: number;
        final?: number;
        project?: number;
        attendance?: number;
    };
    syllabus?: {
        topics: string[];
        objectives: string[];
        resources: string[];
    };
}
