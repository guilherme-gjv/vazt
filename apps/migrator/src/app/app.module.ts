import { DatabaseModule } from '@desafiov3/database';
import { UserInfrastructureModule } from '@desafiov3/user';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthInfrastructureModule } from '@desafiov3/auth';
import { AiInfrastructureModule } from '@desafiov3/ai';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    AuthInfrastructureModule,
    UserInfrastructureModule,
    AiInfrastructureModule,
  ],
  providers: [
    {
      provide: 'TOOLS',
      useValue: [],
    },
  ],
})
export class AppModule {}
