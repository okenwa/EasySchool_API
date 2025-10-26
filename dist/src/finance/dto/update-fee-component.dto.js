"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFeeComponentDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_fee_component_dto_1 = require("./create-fee-component.dto");
class UpdateFeeComponentDto extends (0, mapped_types_1.PartialType)((0, mapped_types_1.OmitType)(create_fee_component_dto_1.CreateFeeComponentDto, ['tenantId', 'schoolId', 'feeStructureId'])) {
}
exports.UpdateFeeComponentDto = UpdateFeeComponentDto;
//# sourceMappingURL=update-fee-component.dto.js.map