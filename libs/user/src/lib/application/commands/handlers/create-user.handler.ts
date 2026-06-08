import { CommandHandler, EventPublisher, ICommandHandler } from '@nestjs/cqrs';
import type { IUserRepository } from '../../../domain/repositories/user.repository';
import { UserEntity } from '../../../domain/entities/user.entity';
import { InjectRepository } from '@desafiov3/database';
import { CreateUserCommand } from '../create-user.command';
import { Inject } from '@nestjs/common';

@CommandHandler(CreateUserCommand)
export class CreateUserHandler implements ICommandHandler<CreateUserCommand> {
  constructor(
    @InjectRepository(UserEntity, 'pg')
    private readonly userRepository: IUserRepository,
    @Inject(EventPublisher)
    private readonly eventPublisher: EventPublisher,
  ) {}

  async execute(command: CreateUserCommand) {
    const { data, persist } = command;

    const user = this.eventPublisher.mergeObjectContext(
      UserEntity.create({
        email: data.email,
        name: data.name,
      }),
    );

    if (persist) {
      await this.userRepository.insert(user);
      user.commit();
    }

    return user.toPlainObject();
  }
}
