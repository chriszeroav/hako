import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { JwtConfigModule } from 'src/jwt-config/jwt-config.module';

@Module({
  imports: [JwtConfigModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
