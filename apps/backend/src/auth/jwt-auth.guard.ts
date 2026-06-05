import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  // NestJS inyecta JwtService porque está disponible en JwtModule
  constructor(private jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. Obtener la request de Express
    const request = context.switchToHttp().getRequest<Request>();

    // 2. Extraer el token de la cookie manualmente
    const token = request.cookies?.access_token;

    if (!token) {
      throw new UnauthorizedException('No hay token');
    }

    // 3. Verificar y decodificar el token con JwtService
    try {
      const payload = this.jwtService.verify(token);

      // 4. Inyectar el usuario en la request para usarlo en el controlador
      request['user'] = {
        id: payload.sub,
        email: payload.email,
      };

      return true;
    } catch {
      throw new UnauthorizedException('Token inválido o expirado');
    }
  }
}
