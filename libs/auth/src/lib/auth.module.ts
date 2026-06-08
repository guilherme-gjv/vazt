import { Module } from '@nestjs/common';
import { AuthApplicationModule } from './application/auth-application.module';
import { CqrsModule } from '@nestjs/cqrs';
import { UserApplicationModule } from '@desafiov3/user';
import { AuthController } from './auth.controller';

@Module({
  imports: [AuthApplicationModule, UserApplicationModule, CqrsModule.forRoot()],
  providers: [],
  controllers: [AuthController],
  exports: [AuthApplicationModule],
})
export class AuthModule {}
