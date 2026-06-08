import { Resolver, ResolveField, Parent } from '@nestjs/graphql';
import { Inject } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetUserQuery } from '../application/queries/get-user.query';

@Resolver('Post')
export class PostResolver {
  constructor(@Inject(QueryBus) private readonly queryBus: QueryBus) {}

  @ResolveField('user')
  getUser(@Parent() post: { saveduserid: string }) {
    if (post.saveduserid) {
      return this.queryBus.execute(new GetUserQuery(post.saveduserid));
    }
    return null;
  }
}
