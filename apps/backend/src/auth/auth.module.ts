import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtConfigModule } from '../jwt-config/jwt-config.module';
import { JwtAuthGuard } from './jwt-auth.guard';

@Module({
  imports: [JwtConfigModule],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard],
  exports: [JwtAuthGuard],
})
export class AuthModule {}
