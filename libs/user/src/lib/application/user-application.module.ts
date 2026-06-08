import { Module } from '@nestjs/common';
import { Commands } from './commands';
import { Queries } from './queries';
import { UserInfrastructureModule } from '../infrastructure/user-infrastructure.module';
import { Events } from './events';

@Module({
  imports: [UserInfrastructureModule],
  controllers: [],
  providers: [...Commands, ...Queries, ...Events],
  exports: [],
})
export class UserApplicationModule {}
