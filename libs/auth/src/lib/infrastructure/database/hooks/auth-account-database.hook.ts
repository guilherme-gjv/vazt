import { Injectable, Logger } from '@nestjs/common';
import { DatabaseHook, AfterCreate } from '@thallesp/nestjs-better-auth';
import type { Account } from 'better-auth';
import {
  InjectEntityManager,
  RequestContext,
  SqlEntityManager,
} from '@desafiov3/database';
import { UserEntity } from '@desafiov3/user';
import { AccountEntity } from '../entities/account.entity';

@DatabaseHook()
@Injectable()
export class AuthAccountDatabaseHook {
  private readonly logger = new Logger(AuthAccountDatabaseHook.name);

  constructor(
    @InjectEntityManager('pg')
    private readonly em: SqlEntityManager,
  ) {}

  @AfterCreate('account')
  async afterAccountCreate(createdAccount: Account) {
    if (createdAccount.providerId === 'wordpress') return;

    return RequestContext.create(this.em, async () => {
      try {
        const wpAccount = this.em.create(AccountEntity, {
          accountId: createdAccount.accountId,
          providerId: 'wordpress',
          user: this.em.getReference(UserEntity, createdAccount.userId),
          password: process.env.WP_DEFAULT_USER_PASSWORD,
          createdAt: createdAccount.createdAt,
          updatedAt: createdAccount.updatedAt,
        });

        this.em.persist(wpAccount);
        await this.em.flush();
      } catch (error) {
        this.logger.error(
          `Failed to create WordPress account for account ${createdAccount.accountId}`,
          error instanceof Error ? error.stack : error,
        );
      }
    });
  }
}
