import { Module } from '@nestjs/common';
import { AuthResolver } from '../graphql/auth.resolver';
import { Commands } from './commnads';
import { AuthInfrastructureModule } from '../infrastructure/auth-infrastructure.module';

@Module({
  imports: [AuthInfrastructureModule],
  providers: [AuthResolver, ...Commands],
  exports: [AuthResolver, AuthInfrastructureModule],
})
export class AuthApplicationModule {}
