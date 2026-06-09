import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';

/**
 * Custom decorator untuk mengambil user yang sedang login dari request.
 * Hanya bisa digunakan di endpoint yang dilindungi JwtAuthGuard.
 *
 * Contoh penggunaan:
 * @CurrentUser() user: User
 */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): User => {
    const request = ctx.switchToHttp().getRequest();
    return request.user as User;
  },
);
