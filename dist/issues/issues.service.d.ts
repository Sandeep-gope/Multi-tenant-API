import { PrismaService } from '../prisma/prisma.service';
import { UserContext } from '../common/user-context.interface';
export declare class IssuesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: {
        title: string;
        description?: string;
    }, user: UserContext): Promise<{
        id: string;
        title: string;
        description: string | null;
        status: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
        assigneeId: string | null;
        createdBy: string;
    }>;
    findAll(user: UserContext): Promise<{
        id: string;
        title: string;
        description: string | null;
        status: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
        assigneeId: string | null;
        createdBy: string;
    }[]>;
    findOne(id: string, user: UserContext): Promise<{
        id: string;
        title: string;
        description: string | null;
        status: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
        assigneeId: string | null;
        createdBy: string;
    } | null>;
    update(id: string, data: {
        title?: string;
        description?: string;
        status?: string;
        assigneeId?: string;
    }, user: UserContext): Promise<{
        id: string;
        title: string;
        description: string | null;
        status: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
        assigneeId: string | null;
        createdBy: string;
    }>;
    delete(id: string, user: UserContext): Promise<{
        id: string;
        title: string;
        description: string | null;
        status: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
        assigneeId: string | null;
        createdBy: string;
    }>;
    private logActivity;
}
