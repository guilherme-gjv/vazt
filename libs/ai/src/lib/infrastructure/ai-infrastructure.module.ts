import { Module } from '@nestjs/common';
import { DatabaseModule } from '@desafiov3/database';
import { ConversationSchema } from './database/entities/conversation.entity';
import { CONVERSATION_REPOSITORY_TOKEN } from '../domain/repositories/conversation.repository';
import { ConversationPostgresRepository } from './database/repositories/conversation-postgres.repository';
import { AI_AGENT_TOKEN } from '../domain/services/ai-agent.service';
import { LangchainAgentService } from './services/langchain/langchain-agent.service';
import { WORDPRESS_CONTENT_SERVICE_TOKEN } from '../domain/services/wordpress-content.service';
import { WordpressContentService } from './services/wordpress/wordpress-content.service';
import { TOOL_RESULT_SYNC_SERVICE_TOKEN } from '../domain/services/tool-result-sync.service';
import { ToolResultSyncService } from './services/tool-result-sync.service';
import { MEDIA_STORAGE_SERVICE } from '../domain/services/media-storage.service';
import { WordpressMediaStorageService } from './services/wordpress/wordpress-media-storage.service';

@Module({
  imports: [DatabaseModule.forFeature([ConversationSchema], 'pg')],
  providers: [
    {
      provide: CONVERSATION_REPOSITORY_TOKEN,
      useClass: ConversationPostgresRepository,
    },
    {
      provide: AI_AGENT_TOKEN,
      useClass: LangchainAgentService,
    },
    {
      provide: WORDPRESS_CONTENT_SERVICE_TOKEN,
      useClass: WordpressContentService,
    },
    {
      provide: TOOL_RESULT_SYNC_SERVICE_TOKEN,
      useClass: ToolResultSyncService,
    },
    {
      provide: MEDIA_STORAGE_SERVICE,
      useClass: WordpressMediaStorageService,
    },
  ],
  exports: [
    DatabaseModule.forFeature([ConversationSchema], 'pg'),
    CONVERSATION_REPOSITORY_TOKEN,
    AI_AGENT_TOKEN,
    WORDPRESS_CONTENT_SERVICE_TOKEN,
    TOOL_RESULT_SYNC_SERVICE_TOKEN,
    MEDIA_STORAGE_SERVICE,
  ],
})
export class AiInfrastructureModule {}
