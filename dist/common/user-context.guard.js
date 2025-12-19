"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserContextGuard = void 0;
const common_1 = require("@nestjs/common");
let UserContextGuard = class UserContextGuard {
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const userId = request.headers['x-user-id'];
        const organizationId = request.headers['x-organization-id'];
        const role = request.headers['x-role'];
        if (!userId || !organizationId || !role || !['ADMIN', 'MEMBER'].includes(role)) {
            return false;
        }
        request.user = { userId, organizationId, role };
        return true;
    }
};
exports.UserContextGuard = UserContextGuard;
exports.UserContextGuard = UserContextGuard = __decorate([
    (0, common_1.Injectable)()
], UserContextGuard);
//# sourceMappingURL=user-context.guard.js.map