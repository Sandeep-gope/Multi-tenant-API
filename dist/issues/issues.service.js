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
Object.defineProperty(exports, "__esModule", { value: true });
exports.IssuesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let IssuesService = class IssuesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data, user) {
        return this.prisma.issue.create({
            data: {
                ...data,
                organizationId: user.organizationId,
                createdBy: user.userId,
            },
        });
    }
    async findAll(user) {
        return this.prisma.issue.findMany({
            where: { organizationId: user.organizationId },
        });
    }
    async findOne(id, user) {
        return this.prisma.issue.findFirst({
            where: { id, organizationId: user.organizationId },
        });
    }
    async update(id, data, user) {
        if (user.role !== 'ADMIN') {
            throw new Error('Unauthorized: Only ADMIN can update issues');
        }
        const issue = await this.findOne(id, user);
        if (!issue)
            throw new Error('Issue not found');
        if (data.status && data.status !== issue.status) {
            await this.logActivity(id, 'STATUS_CHANGED', issue.status, data.status, user);
        }
        if (data.assigneeId !== undefined && data.assigneeId !== issue.assigneeId) {
            await this.logActivity(id, 'ASSIGNEE_CHANGED', issue.assigneeId || '', data.assigneeId || '', user);
        }
        return this.prisma.issue.update({
            where: { id },
            data,
        });
    }
    async delete(id, user) {
        if (user.role !== 'ADMIN') {
            throw new Error('Unauthorized: Only ADMIN can delete issues');
        }
        const issue = await this.findOne(id, user);
        if (!issue)
            throw new Error('Issue not found');
        return this.prisma.issue.delete({
            where: { id },
        });
    }
    async logActivity(issueId, action, oldValue, newValue, user) {
        await this.prisma.activity.create({
            data: {
                issueId,
                action,
                oldValue,
                newValue,
                userId: user.userId,
                organizationId: user.organizationId,
            },
        });
    }
};
exports.IssuesService = IssuesService;
exports.IssuesService = IssuesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], IssuesService);
//# sourceMappingURL=issues.service.js.map