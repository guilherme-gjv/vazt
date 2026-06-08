import {
  CreateUserCommand,
  UserCreatedEvent,
  UserEntity,
} from '@desafiov3/user';
import { Inject, Injectable } from '@nestjs/common';
import { CommandBus, EventPublisher } from '@nestjs/cqrs';
import {
  DatabaseHook,
  BeforeCreate,
  AfterCreate,
} from '@thallesp/nestjs-better-auth';
import type { User } from 'better-auth';

@DatabaseHook()
@Injectable()
export class AuthUserDatabaseHook {
  constructor(
    @Inject(CommandBus)
    private readonly commandBus: CommandBus,
    @Inject(EventPublisher)
    private readonly eventPublisher: EventPublisher,
  ) {}

  @BeforeCreate('user')
  async beforeUserCreate(user: User) {
    const generatedUser = await this.commandBus.execute(
      new CreateUserCommand(
        {
          email: user.email,
          name: user.name,
        },
        false,
      ),
    );

    return { data: generatedUser };
  }

  @AfterCreate('user')
  async afterUserCreate(createdUser: User) {
    const user = this.eventPublisher.mergeObjectContext(
      new UserEntity({
        id: createdUser.id,
        name: createdUser.name,
        email: createdUser.email,
        emailVerified: createdUser.emailVerified,
        createdAt: createdUser.createdAt,
        updatedAt: createdUser.updatedAt,
      }),
    );

    user.apply(new UserCreatedEvent(user));
    user.commit();
  }
}
