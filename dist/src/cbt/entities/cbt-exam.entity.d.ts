import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Exam } from '../../exams/entities/exam.entity';
import { CbtQuestion } from './cbt-question.entity';
import { CbtAttempt } from './cbt-attempt.entity';
import { CbtStatus } from '../enums/cbt-status.enum';
export declare class CbtExam extends TenantBaseEntity {
    examId: string;
    title: string;
    description: string;
    status: CbtStatus;
    duration: number;
    totalQuestions: number;
    totalMarks: number;
    passMarks: number;
    startTime: Date;
    endTime: Date;
    allowMultipleAttempts: boolean;
    maxAttempts: number;
    shuffleQuestions: boolean;
    shuffleOptions: boolean;
    showCorrectAnswers: boolean;
    showResultsImmediately: boolean;
    accessControl: {
        allowedUsers?: string[];
        allowedClasses?: string[];
        allowedSections?: string[];
        ipRestrictions?: string[];
    };
    settings: {
        allowCalculator?: boolean;
        allowDictionary?: boolean;
        allowFullscreen?: boolean;
        preventCopy?: boolean;
        preventPrint?: boolean;
        autoSubmit?: boolean;
        warningTime?: number;
    };
    instructions: string[];
    exam: Exam;
    questions: CbtQuestion[];
    attempts: CbtAttempt[];
}
