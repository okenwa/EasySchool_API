import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { CbtExam } from './cbt-exam.entity';
import { CbtQuestionOption } from './cbt-question-option.entity';
import { QuestionType } from '../enums/question-type.enum';
import { DifficultyLevel } from '../enums/difficulty-level.enum';
export declare class CbtQuestion extends TenantBaseEntity {
    cbtExamId: string;
    question: string;
    description: string;
    type: QuestionType;
    difficulty: DifficultyLevel;
    marks: number;
    negativeMarks: number;
    mediaFiles: {
        type: string;
        url: string;
        caption?: string;
    }[];
    correctAnswers: string[];
    explanation: string;
    tags: string[];
    order: number;
    isActive: boolean;
    cbtExam: CbtExam;
    options: CbtQuestionOption[];
}
