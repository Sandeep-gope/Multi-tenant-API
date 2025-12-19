import { IssuesService } from './issues.service';
export declare class IssuesController {
    private readonly issuesService;
    constructor(issuesService: IssuesService);
    create(body: {
        title: string;
        description?: string;
    }, req: any): Promise<{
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
    findAll(req: any): Promise<{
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
    findOne(id: string, req: any): Promise<{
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
    update(id: string, body: {
        title?: string;
        description?: string;
        status?: string;
        assigneeId?: string;
    }, req: any): Promise<{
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
    delete(id: string, req: any): Promise<{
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
}
