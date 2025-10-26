"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Gender = void 0;
const graphql_1 = require("@nestjs/graphql");
var Gender;
(function (Gender) {
    Gender["MALE"] = "male";
    Gender["FEMALE"] = "female";
    Gender["OTHER"] = "other";
    Gender["PREFER_NOT_TO_SAY"] = "prefer_not_to_say";
})(Gender || (exports.Gender = Gender = {}));
(0, graphql_1.registerEnumType)(Gender, {
    name: 'Gender',
    description: 'Gender options',
});
//# sourceMappingURL=gender.enum.js.map