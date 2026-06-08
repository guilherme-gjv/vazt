import { Module } from '@nestjs/common';
import { AiInfrastructureModule } from './infrastructure/ai-infrastructure.module';
import { ConversationController } from './conversation.controller';

@Module({
  imports: [AiInfrastructureModule],
  controllers: [ConversationController],
  providers: [],
  exports: [],
})
export class AiModule {}
