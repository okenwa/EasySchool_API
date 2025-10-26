"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Role = void 0;
const graphql_1 = require("@nestjs/graphql");
var Role;
(function (Role) {
    Role["SUPER_ADMIN"] = "super_admin";
    Role["ADMIN"] = "admin";
    Role["PRINCIPAL"] = "principal";
    Role["VICE_PRINCIPAL"] = "vice_principal";
    Role["TEACHER"] = "teacher";
    Role["HEAD_TEACHER"] = "head_teacher";
    Role["LIBRARIAN"] = "librarian";
    Role["ACCOUNTANT"] = "accountant";
    Role["NURSE"] = "nurse";
    Role["SECURITY"] = "security";
    Role["CLEANER"] = "cleaner";
    Role["DRIVER"] = "driver";
    Role["PARENT"] = "parent";
    Role["STUDENT"] = "student";
    Role["GUARDIAN"] = "guardian";
})(Role || (exports.Role = Role = {}));
(0, graphql_1.registerEnumType)(Role, {
    name: 'Role',
    description: 'User role in the system',
});
//# sourceMappingURL=role.enum.js.map