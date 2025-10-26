"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateStudentFeeDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_student_fee_dto_1 = require("./create-student-fee.dto");
class UpdateStudentFeeDto extends (0, mapped_types_1.PartialType)((0, mapped_types_1.OmitType)(create_student_fee_dto_1.CreateStudentFeeDto, ['tenantId', 'schoolId', 'studentId', 'feeStructureId'])) {
}
exports.UpdateStudentFeeDto = UpdateStudentFeeDto;
//# sourceMappingURL=update-student-fee.dto.js.map