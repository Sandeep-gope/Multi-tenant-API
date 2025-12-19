import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class UserContextGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean;
}
