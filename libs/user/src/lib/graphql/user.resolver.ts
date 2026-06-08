import {
  Resolver,
  Query,
  Args,
  ResolveReference,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { Inject } from '@nestjs/common';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { QueryBus } from '@nestjs/cqrs';
import { GetUserQuery } from '../application/queries/get-user.query';
import { GetPostsByUserIdQuery } from '../application/queries/get-posts-by-user-id.query';

@Resolver('User')
export class UserResolver {
  constructor(@Inject(QueryBus) private readonly queryBus: QueryBus) {}

  @Query('user')
  findOne(@Args('id') id: string) {
    return this.queryBus.execute(new GetUserQuery(id));
  }

  @ResolveReference()
  resolveReference(reference: { __typename: string; id: string }) {
    return this.queryBus.execute(new GetUserQuery(reference.id));
  }

  @AllowAnonymous()
  @ResolveField('posts')
  findAllPosts(@Parent() user: { id: string }) {
    return this.queryBus.execute(new GetPostsByUserIdQuery(user.id));
  }
}
