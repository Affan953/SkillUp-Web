import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Guard yang melindungi endpoint private.
 * Endpoint yang menggunakan guard ini wajib menyertakan JWT token yang valid.
 * Jika token tidak ada atau tidak valid, akan mereturn 401 Unauthorized.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
