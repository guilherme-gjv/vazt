import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetUserQuery } from '../get-user.query';
import type { IUserRepository } from '../../../domain/repositories/user.repository';
import { InjectRepository } from '@desafiov3/database';
import { UserEntity } from '../../../domain/entities/user.entity';

@QueryHandler(GetUserQuery)
export class GetUserHandler implements IQueryHandler<GetUserQuery> {
  constructor(
    @InjectRepository(UserEntity, 'pg')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(query: GetUserQuery) {
    const { userId } = query;
    return this.userRepository.findOne({ id: userId });
  }
}
