import { Inject, Injectable, Logger } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { DatabaseHook, BeforeCreate } from '@thallesp/nestjs-better-auth';
import type { Session } from 'better-auth';
import { LoginCommand } from '../../../application/commnads/login.command';
import { GetUserQuery } from '@desafiov3/user';
import {
  InjectEntityManager,
  RequestContext,
  SqlEntityManager,
} from '@desafiov3/database';
import { AccountEntity } from '../entities/account.entity';
import { UserEntity } from '@desafiov3/user';

@DatabaseHook()
@Injectable()
export class AuthSessionDatabaseHook {
  private readonly logger = new Logger(AuthSessionDatabaseHook.name);

  constructor(
    @Inject(CommandBus)
    private readonly commandBus: CommandBus,
    @Inject(QueryBus)
    private readonly queryBus: QueryBus,
    @InjectEntityManager('pg')
    private readonly em: SqlEntityManager,
  ) {}

  @BeforeCreate('session')
  async beforeSessionCreate(session: Session) {
    return RequestContext.create(this.em, async () => {
      try {
        const user = await this.queryBus.execute(
          new GetUserQuery(session.userId),
        );

        if (!user?.name) return { data: session };

        const sessionData = await this.commandBus.execute(
          new LoginCommand({ username: user.name }),
        );

        if (!sessionData) return { data: session };

        let wpAccount = await this.em.findOne(AccountEntity, {
          providerId: 'wordpress',
          user: { id: session.userId },
        });

        if (wpAccount) {
          wpAccount.accessToken = sessionData.authToken;
          wpAccount.refreshToken = sessionData.refreshToken;
          wpAccount.accessTokenExpiresAt = new Date(sessionData.expiresAt);
        } else {
          wpAccount = this.em.create(AccountEntity, {
            accountId: user.name,
            providerId: 'wordpress',
            accessToken: sessionData.authToken,
            refreshToken: sessionData.refreshToken,
            accessTokenExpiresAt: new Date(sessionData.expiresAt),
            user: this.em.getReference(UserEntity, session.userId),
            updatedAt: new Date(),
            createdAt: new Date(),
          });
          this.em.persist(wpAccount);
        }

        await this.em.flush();
      } catch (error) {
        this.logger.error(
          `Failed to save WordPress account for session user ${session.userId}`,
          error instanceof Error ? error.stack : error,
        );
      }

      return { data: session };
    });
  }
}
