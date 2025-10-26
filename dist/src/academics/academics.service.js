"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcademicsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const academic_year_entity_1 = require("./entities/academic-year.entity");
const class_entity_1 = require("./entities/class.entity");
const class_section_entity_1 = require("./entities/class-section.entity");
const subject_entity_1 = require("./entities/subject.entity");
let AcademicsService = class AcademicsService {
    academicYearRepository;
    classRepository;
    classSectionRepository;
    subjectRepository;
    constructor(academicYearRepository, classRepository, classSectionRepository, subjectRepository) {
        this.academicYearRepository = academicYearRepository;
        this.classRepository = classRepository;
        this.classSectionRepository = classSectionRepository;
        this.subjectRepository = subjectRepository;
    }
    async createAcademicYear(createDto) {
        const startDate = new Date(createDto.startDate);
        const endDate = new Date(createDto.endDate);
        if (endDate <= startDate) {
            throw new common_1.BadRequestException('End date must be after start date');
        }
        if (createDto.isCurrent) {
            await this.academicYearRepository.update({ schoolId: createDto.schoolId, isCurrent: true }, { isCurrent: false });
        }
        if (!createDto.settings) {
            createDto.settings = {
                gradingSystem: 'percentage',
                attendanceThreshold: 75,
                maxAbsenceDays: 30,
                workingDays: 200,
            };
        }
        const academicYear = this.academicYearRepository.create(createDto);
        return await this.academicYearRepository.save(academicYear);
    }
    async findAllAcademicYears(filters) {
        const where = {};
        if (filters?.tenantId)
            where.tenantId = filters.tenantId;
        if (filters?.schoolId)
            where.schoolId = filters.schoolId;
        if (filters?.isCurrent !== undefined)
            where.isCurrent = filters.isCurrent;
        if (filters?.isActive !== undefined)
            where.isActive = filters.isActive;
        return await this.academicYearRepository.find({
            where,
            relations: ['school', 'classes'],
            order: { startDate: 'DESC' },
        });
    }
    async findOneAcademicYear(id) {
        const academicYear = await this.academicYearRepository.findOne({
            where: { id },
            relations: ['school', 'classes'],
        });
        if (!academicYear) {
            throw new common_1.NotFoundException(`Academic year with ID ${id} not found`);
        }
        return academicYear;
    }
    async getCurrentAcademicYear(schoolId) {
        return await this.academicYearRepository.findOne({
            where: { schoolId, isCurrent: true, isActive: true },
            relations: ['classes'],
        });
    }
    async updateAcademicYear(id, updateDto) {
        const academicYear = await this.findOneAcademicYear(id);
        if (updateDto.startDate && updateDto.endDate) {
            const startDate = new Date(updateDto.startDate);
            const endDate = new Date(updateDto.endDate);
            if (endDate <= startDate) {
                throw new common_1.BadRequestException('End date must be after start date');
            }
        }
        if (updateDto.isCurrent) {
            await this.academicYearRepository.update({ schoolId: academicYear.schoolId, isCurrent: true }, { isCurrent: false });
        }
        Object.assign(academicYear, updateDto);
        return await this.academicYearRepository.save(academicYear);
    }
    async removeAcademicYear(id) {
        const academicYear = await this.findOneAcademicYear(id);
        if (academicYear.isCurrent) {
            throw new common_1.BadRequestException('Cannot delete the current academic year');
        }
        await this.academicYearRepository.softDelete(id);
    }
    async setCurrentAcademicYear(id) {
        const academicYear = await this.findOneAcademicYear(id);
        await this.academicYearRepository.update({ schoolId: academicYear.schoolId, isCurrent: true }, { isCurrent: false });
        academicYear.isCurrent = true;
        academicYear.isActive = true;
        return await this.academicYearRepository.save(academicYear);
    }
    async createClass(createDto) {
        const academicYear = await this.findOneAcademicYear(createDto.academicYearId);
        if (!academicYear.isActive) {
            throw new common_1.BadRequestException('Cannot create class for inactive academic year');
        }
        if (!createDto.settings) {
            createDto.settings = {
                attendanceRequired: true,
                homeworkWeight: 20,
                examWeight: 70,
                projectWeight: 10,
            };
        }
        const classEntity = this.classRepository.create(createDto);
        return await this.classRepository.save(classEntity);
    }
    async findAllClasses(filters) {
        const queryBuilder = this.classRepository.createQueryBuilder('class');
        if (filters?.tenantId) {
            queryBuilder.andWhere('class.tenantId = :tenantId', { tenantId: filters.tenantId });
        }
        if (filters?.schoolId) {
            queryBuilder.andWhere('class.schoolId = :schoolId', { schoolId: filters.schoolId });
        }
        if (filters?.academicYearId) {
            queryBuilder.andWhere('class.academicYearId = :academicYearId', { academicYearId: filters.academicYearId });
        }
        if (filters?.isActive !== undefined) {
            queryBuilder.andWhere('class.isActive = :isActive', { isActive: filters.isActive });
        }
        if (filters?.search) {
            queryBuilder.andWhere('(class.name LIKE :search OR class.shortName LIKE :search)', { search: `%${filters.search}%` });
        }
        queryBuilder
            .leftJoinAndSelect('class.academicYear', 'academicYear')
            .leftJoinAndSelect('class.sections', 'sections')
            .leftJoinAndSelect('class.subjects', 'subjects')
            .leftJoinAndSelect('class.students', 'students')
            .orderBy('class.createdAt', 'DESC');
        return await queryBuilder.getMany();
    }
    async findOneClass(id) {
        const classEntity = await this.classRepository.findOne({
            where: { id },
            relations: ['academicYear', 'sections', 'subjects', 'students'],
        });
        if (!classEntity) {
            throw new common_1.NotFoundException(`Class with ID ${id} not found`);
        }
        return classEntity;
    }
    async findClassesByAcademicYear(academicYearId) {
        return await this.classRepository.find({
            where: { academicYearId },
            relations: ['sections', 'subjects', 'students'],
            order: { name: 'ASC' },
        });
    }
    async updateClass(id, updateDto) {
        const classEntity = await this.findOneClass(id);
        Object.assign(classEntity, updateDto);
        return await this.classRepository.save(classEntity);
    }
    async removeClass(id) {
        const classEntity = await this.findOneClass(id);
        await this.classRepository.softDelete(id);
    }
    async toggleClassStatus(id, isActive) {
        const classEntity = await this.findOneClass(id);
        classEntity.isActive = isActive;
        return await this.classRepository.save(classEntity);
    }
    async createClassSection(createDto) {
        const classEntity = await this.findOneClass(createDto.classId);
        if (!classEntity.isActive) {
            throw new common_1.BadRequestException('Cannot create section for inactive class');
        }
        const section = this.classSectionRepository.create(createDto);
        return await this.classSectionRepository.save(section);
    }
    async findAllClassSections(filters) {
        const where = {};
        if (filters?.tenantId)
            where.tenantId = filters.tenantId;
        if (filters?.schoolId)
            where.schoolId = filters.schoolId;
        if (filters?.classId)
            where.classId = filters.classId;
        if (filters?.isActive !== undefined)
            where.isActive = filters.isActive;
        return await this.classSectionRepository.find({
            where,
            relations: ['class'],
            order: { name: 'ASC' },
        });
    }
    async findOneClassSection(id) {
        const section = await this.classSectionRepository.findOne({
            where: { id },
            relations: ['class'],
        });
        if (!section) {
            throw new common_1.NotFoundException(`Class section with ID ${id} not found`);
        }
        return section;
    }
    async findSectionsByClass(classId) {
        return await this.classSectionRepository.find({
            where: { classId },
            order: { name: 'ASC' },
        });
    }
    async updateClassSection(id, updateDto) {
        const section = await this.findOneClassSection(id);
        Object.assign(section, updateDto);
        return await this.classSectionRepository.save(section);
    }
    async removeClassSection(id) {
        const section = await this.findOneClassSection(id);
        await this.classSectionRepository.softDelete(id);
    }
    async toggleClassSectionStatus(id, isActive) {
        const section = await this.findOneClassSection(id);
        section.isActive = isActive;
        return await this.classSectionRepository.save(section);
    }
    async createSubject(createDto) {
        const classEntity = await this.findOneClass(createDto.classId);
        if (!classEntity.isActive) {
            throw new common_1.BadRequestException('Cannot create subject for inactive class');
        }
        if (createDto.code) {
            const existingSubject = await this.subjectRepository.findOne({
                where: {
                    classId: createDto.classId,
                    code: createDto.code,
                },
            });
            if (existingSubject) {
                throw new common_1.ConflictException('Subject code already exists for this class');
            }
        }
        if (!createDto.assessmentWeights) {
            createDto.assessmentWeights = {
                homework: 10,
                quiz: 15,
                midterm: 25,
                final: 40,
                project: 5,
                attendance: 5,
            };
        }
        const subject = this.subjectRepository.create(createDto);
        return await this.subjectRepository.save(subject);
    }
    async findAllSubjects(filters) {
        const queryBuilder = this.subjectRepository.createQueryBuilder('subject');
        if (filters?.tenantId) {
            queryBuilder.andWhere('subject.tenantId = :tenantId', { tenantId: filters.tenantId });
        }
        if (filters?.schoolId) {
            queryBuilder.andWhere('subject.schoolId = :schoolId', { schoolId: filters.schoolId });
        }
        if (filters?.classId) {
            queryBuilder.andWhere('subject.classId = :classId', { classId: filters.classId });
        }
        if (filters?.type) {
            queryBuilder.andWhere('subject.type = :type', { type: filters.type });
        }
        if (filters?.category) {
            queryBuilder.andWhere('subject.category = :category', { category: filters.category });
        }
        if (filters?.isActive !== undefined) {
            queryBuilder.andWhere('subject.isActive = :isActive', { isActive: filters.isActive });
        }
        if (filters?.search) {
            queryBuilder.andWhere('(subject.name LIKE :search OR subject.code LIKE :search)', { search: `%${filters.search}%` });
        }
        queryBuilder
            .leftJoinAndSelect('subject.class', 'class')
            .orderBy('subject.name', 'ASC');
        return await queryBuilder.getMany();
    }
    async findOneSubject(id) {
        const subject = await this.subjectRepository.findOne({
            where: { id },
            relations: ['class'],
        });
        if (!subject) {
            throw new common_1.NotFoundException(`Subject with ID ${id} not found`);
        }
        return subject;
    }
    async findSubjectsByClass(classId) {
        return await this.subjectRepository.find({
            where: { classId },
            order: { name: 'ASC' },
        });
    }
    async updateSubject(id, updateDto) {
        const subject = await this.findOneSubject(id);
        if (updateDto.code && updateDto.code !== subject.code) {
            const existingSubject = await this.subjectRepository.findOne({
                where: {
                    classId: subject.classId,
                    code: updateDto.code,
                },
            });
            if (existingSubject) {
                throw new common_1.ConflictException('Subject code already exists for this class');
            }
        }
        Object.assign(subject, updateDto);
        return await this.subjectRepository.save(subject);
    }
    async removeSubject(id) {
        const subject = await this.findOneSubject(id);
        await this.subjectRepository.softDelete(id);
    }
    async toggleSubjectStatus(id, isActive) {
        const subject = await this.findOneSubject(id);
        subject.isActive = isActive;
        return await this.subjectRepository.save(subject);
    }
    async getAcademicYearStatistics(academicYearId) {
        const academicYear = await this.findOneAcademicYear(academicYearId);
        const classes = await this.findClassesByAcademicYear(academicYearId);
        let totalSections = 0;
        let totalSubjects = 0;
        let totalStudents = 0;
        for (const classEntity of classes) {
            const sections = await this.findSectionsByClass(classEntity.id);
            const subjects = await this.findSubjectsByClass(classEntity.id);
            totalSections += sections.length;
            totalSubjects += subjects.length;
            totalStudents += classEntity.students?.length || 0;
        }
        return {
            totalClasses: classes.length,
            totalSections,
            totalSubjects,
            totalStudents,
        };
    }
    async getClassStatistics(classId) {
        const classEntity = await this.findOneClass(classId);
        const sections = await this.findSectionsByClass(classId);
        const subjects = await this.findSubjectsByClass(classId);
        const totalStudents = classEntity.students?.length || 0;
        const maxStudents = classEntity.maxStudents || 0;
        const availableSeats = maxStudents > 0 ? maxStudents - totalStudents : 0;
        return {
            totalSections: sections.length,
            totalSubjects: subjects.length,
            totalStudents,
            maxStudents,
            availableSeats,
        };
    }
};
exports.AcademicsService = AcademicsService;
exports.AcademicsService = AcademicsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(academic_year_entity_1.AcademicYear)),
    __param(1, (0, typeorm_1.InjectRepository)(class_entity_1.Class)),
    __param(2, (0, typeorm_1.InjectRepository)(class_section_entity_1.ClassSection)),
    __param(3, (0, typeorm_1.InjectRepository)(subject_entity_1.Subject)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AcademicsService);
//# sourceMappingURL=academics.service.js.map