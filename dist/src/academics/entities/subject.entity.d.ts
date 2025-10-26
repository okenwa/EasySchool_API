import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Class } from './class.entity';
import { SubjectType } from '../enums/subject-type.enum';
import { SubjectCategory } from '../enums/subject-category.enum';
export declare class Subject extends TenantBaseEntity {
    classId: string;
    name: string;
    shortName: string;
    code: string;
    description: string;
    type: SubjectType;
    category: SubjectCategory;
    credits: number;
    maxMarks: number;
    passMarks: number;
    gradingScale: {
        grade: string;
        minMarks: number;
        maxMarks: number;
        points: number;
    }[];
    assessmentWeights: {
        homework?: number;
        quiz?: number;
        midterm?: number;
        final?: number;
        project?: number;
        attendance?: number;
    };
    isActive: boolean;
    syllabus: {
        topics: string[];
        objectives: string[];
        resources: string[];
    };
    class: Class;
}
