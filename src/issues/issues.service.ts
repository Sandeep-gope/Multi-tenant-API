import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserContext } from '../common/user-context.interface';

@Injectable()
export class IssuesService {
  constructor(private prisma: PrismaService) {}

  async create(data: { title: string; description?: string }, user: UserContext) {
    return this.prisma.issue.create({
      data: {
        ...data,
        organizationId: user.organizationId,
        createdBy: user.userId,
      },
    });
  }

  async findAll(user: UserContext) {
    return this.prisma.issue.findMany({
      where: { organizationId: user.organizationId },
    });
  }

  async findOne(id: string, user: UserContext) {
    return this.prisma.issue.findFirst({
      where: { id, organizationId: user.organizationId },
    });
  }

  async update(id: string, data: { title?: string; description?: string; status?: string; assigneeId?: string }, user: UserContext) {
    if (user.role !== 'ADMIN') {
      throw new Error('Unauthorized: Only ADMIN can update issues');
    }

    const issue = await this.findOne(id, user);
    if (!issue) throw new Error('Issue not found');

    // Log activity for status or assignee changes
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

  async delete(id: string, user: UserContext) {
    if (user.role !== 'ADMIN') {
      throw new Error('Unauthorized: Only ADMIN can delete issues');
    }

    const issue = await this.findOne(id, user);
    if (!issue) throw new Error('Issue not found');

    return this.prisma.issue.delete({
      where: { id },
    });
  }

  private async logActivity(issueId: string, action: string, oldValue: string | null, newValue: string | null, user: UserContext) {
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
}
