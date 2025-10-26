"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortalParentModule = void 0;
const common_1 = require("@nestjs/common");
const portal_parent_service_1 = require("./portal-parent.service");
const portal_parent_controller_1 = require("./portal-parent.controller");
let PortalParentModule = class PortalParentModule {
};
exports.PortalParentModule = PortalParentModule;
exports.PortalParentModule = PortalParentModule = __decorate([
    (0, common_1.Module)({
        providers: [portal_parent_service_1.PortalParentService],
        controllers: [portal_parent_controller_1.PortalParentController]
    })
], PortalParentModule);
//# sourceMappingURL=portal-parent.module.js.map