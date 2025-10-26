import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { CbtExam } from './cbt-exam.entity';
import { Student } from '../../sis/entities/student.entity';
import { AttemptStatus } from '../enums/attempt-status.enum';
export declare class CbtAttempt extends TenantBaseEntity {
    cbtExamId: string;
    studentId: string;
    startTime: Date;
    endTime: Date;
    submittedAt: Date;
    status: AttemptStatus;
    answers: {
        questionId: string;
        answer: string | string[];
        timestamp: Date;
        isMarkedForReview: boolean;
    }[];
    totalQuestions: number;
    answeredQuestions: number;
    markedForReview: number;
    correctAnswers: number;
    wrongAnswers: number;
    skippedQuestions: number;
    marksObtained: number;
    totalMarks: number;
    percentage: number;
    isPassed: boolean;
    timeSpent: {
        questionId: string;
        timeSpent: number;
    }[];
    cheatingDetected: {
        type: string;
        timestamp: Date;
        details: string;
    }[];
    technicalIssues: {
        type: string;
        timestamp: Date;
        description: string;
        resolved: boolean;
    }[];
    ipAddress: string;
    userAgent: string;
    deviceInfo: {
        browser: string;
        os: string;
        screenResolution: string;
        timezone: string;
    };
    cbtExam: CbtExam;
    student: Student;
}
