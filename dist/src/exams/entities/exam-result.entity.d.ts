import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Exam } from './exam.entity';
import { Student } from '../../sis/entities/student.entity';
import { Grade } from '../enums/grade.enum';
export declare class ExamResult extends TenantBaseEntity {
    examId: string;
    studentId: string;
    marksObtained: number;
    totalMarks: number;
    percentage: number;
    grade: Grade;
    gradePoints: number;
    isPassed: boolean;
    remarks: string;
    subjectWiseMarks: {
        subjectId: string;
        subjectName: string;
        marksObtained: number;
        totalMarks: number;
        grade?: string;
    }[];
    questionWiseMarks: {
        questionNumber: number;
        marksObtained: number;
        totalMarks: number;
        feedback?: string;
    }[];
    rank: number;
    classAverage: number;
    classHighest: number;
    classLowest: number;
    isAbsent: boolean;
    absenceReason: string;
    isMalpractice: boolean;
    malpracticeDetails: string;
    resultPublishedAt: Date;
    publishedBy: string;
    teacherComments: {
        teacherId: string;
        teacherName: string;
        comment: string;
        timestamp: Date;
    }[];
    exam: Exam;
    student: Student;
}
