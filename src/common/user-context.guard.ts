import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { UserContext } from './user-context.interface';

@Injectable()
export class UserContextGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const userId = request.headers['x-user-id'];
    const organizationId = request.headers['x-organization-id'];
    const role = request.headers['x-role'];

    if (!userId || !organizationId || !role || !['ADMIN', 'MEMBER'].includes(role)) {
      return false;
    }

    request.user = { userId, organizationId, role } as UserContext;
    return true;
  }
}