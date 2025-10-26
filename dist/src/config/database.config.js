"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDatabaseConfig = void 0;
const base_entity_1 = require("../common/entities/base.entity");
const tenant_base_entity_1 = require("../common/entities/tenant-base.entity");
const user_entity_1 = require("../auth/entities/user.entity");
const user_profile_entity_1 = require("../auth/entities/user-profile.entity");
const login_session_entity_1 = require("../auth/entities/login-session.entity");
const tenant_entity_1 = require("../tenancy/entities/tenant.entity");
const school_entity_1 = require("../tenancy/entities/school.entity");
const subscription_entity_1 = require("../tenancy/entities/subscription.entity");
const student_entity_1 = require("../sis/entities/student.entity");
const student_guardian_entity_1 = require("../sis/entities/student-guardian.entity");
const student_document_entity_1 = require("../sis/entities/student-document.entity");
const academic_year_entity_1 = require("../academics/entities/academic-year.entity");
const class_entity_1 = require("../academics/entities/class.entity");
const class_section_entity_1 = require("../academics/entities/class-section.entity");
const subject_entity_1 = require("../academics/entities/subject.entity");
const staff_entity_1 = require("../staff/entities/staff.entity");
const department_entity_1 = require("../staff/entities/department.entity");
const staff_document_entity_1 = require("../staff/entities/staff-document.entity");
const staff_leave_entity_1 = require("../staff/entities/staff-leave.entity");
const staff_salary_entity_1 = require("../staff/entities/staff-salary.entity");
const exam_entity_1 = require("../exams/entities/exam.entity");
const exam_schedule_entity_1 = require("../exams/entities/exam-schedule.entity");
const exam_result_entity_1 = require("../exams/entities/exam-result.entity");
const cbt_exam_entity_1 = require("../cbt/entities/cbt-exam.entity");
const cbt_question_entity_1 = require("../cbt/entities/cbt-question.entity");
const cbt_question_option_entity_1 = require("../cbt/entities/cbt-question-option.entity");
const cbt_attempt_entity_1 = require("../cbt/entities/cbt-attempt.entity");
const fee_structure_entity_1 = require("../finance/entities/fee-structure.entity");
const fee_component_entity_1 = require("../finance/entities/fee-component.entity");
const student_fee_entity_1 = require("../finance/entities/student-fee.entity");
const payment_entity_1 = require("../finance/entities/payment.entity");
const getDatabaseConfig = (configService) => ({
    type: 'postgres',
    url: configService.get('DB_URL'),
    host: configService.get('DB_HOST', 'localhost'),
    port: parseInt(configService.get('DB_PORT', '5432'), 10),
    username: configService.get('DB_USER', 'postgres'),
    password: configService.get('DB_PASSWORD', ''),
    database: configService.get('DB_NAME', 'school_suite'),
    entities: [
        base_entity_1.BaseEntity,
        tenant_base_entity_1.TenantBaseEntity,
        user_entity_1.User,
        user_profile_entity_1.UserProfile,
        login_session_entity_1.LoginSession,
        tenant_entity_1.Tenant,
        school_entity_1.School,
        subscription_entity_1.Subscription,
        student_entity_1.Student,
        student_guardian_entity_1.StudentGuardian,
        student_document_entity_1.StudentDocument,
        academic_year_entity_1.AcademicYear,
        class_entity_1.Class,
        class_section_entity_1.ClassSection,
        subject_entity_1.Subject,
        staff_entity_1.Staff,
        department_entity_1.Department,
        staff_document_entity_1.StaffDocument,
        staff_leave_entity_1.StaffLeave,
        staff_salary_entity_1.StaffSalary,
        exam_entity_1.Exam,
        exam_schedule_entity_1.ExamSchedule,
        exam_result_entity_1.ExamResult,
        cbt_exam_entity_1.CbtExam,
        cbt_question_entity_1.CbtQuestion,
        cbt_question_option_entity_1.CbtQuestionOption,
        cbt_attempt_entity_1.CbtAttempt,
        fee_structure_entity_1.FeeStructure,
        fee_component_entity_1.FeeComponent,
        student_fee_entity_1.StudentFee,
        payment_entity_1.Payment,
    ],
    autoLoadEntities: true,
    synchronize: configService.get('NODE_ENV') === 'development',
    logging: configService.get('NODE_ENV') === 'development',
    migrations: ['dist/migrations/*.js'],
    migrationsRun: false,
    extra: {
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
    },
    ssl: configService.get('NODE_ENV') === 'production' ? {
        rejectUnauthorized: false,
    } : false,
});
exports.getDatabaseConfig = getDatabaseConfig;
//# sourceMappingURL=database.config.js.map