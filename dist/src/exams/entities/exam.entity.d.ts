import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { AcademicYear } from '../../academics/entities/academic-year.entity';
import { Class } from '../../academics/entities/class.entity';
import { Subject } from '../../academics/entities/subject.entity';
import { ExamType } from '../enums/exam-type.enum';
import { ExamStatus } from '../enums/exam-status.enum';
import { ExamSchedule } from './exam-schedule.entity';
import { ExamResult } from './exam-result.entity';
export declare class Exam extends TenantBaseEntity {
    academicYearId: string;
    classId: string;
    subjectId: string;
    name: string;
    description: string;
    type: ExamType;
    status: ExamStatus;
    examDate: Date;
    startTime: string;
    endTime: string;
    duration: number;
    totalMarks: number;
    passMarks: number;
    weightage: number;
    isCompulsory: boolean;
    allowRetake: boolean;
    instructions: string[];
    questionPattern: {
        type: string;
        count: number;
        marks: number;
    }[];
    gradingCriteria: {
        grade: string;
        minPercentage: number;
        maxPercentage: number;
        points: number;
    }[];
    settings: {
        allowCalculator?: boolean;
        allowDictionary?: boolean;
        allowReferenceMaterials?: boolean;
        randomizeQuestions?: boolean;
        showResultsImmediately?: boolean;
    };
    academicYear: AcademicYear;
    class: Class;
    subject: Subject;
    schedules: ExamSchedule[];
    results: ExamResult[];
}
