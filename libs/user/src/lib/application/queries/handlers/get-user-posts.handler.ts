import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetPostsByUserIdQuery } from '../get-posts-by-user-id.query';
import {
  POSTS_BY_USER_ID_REQUEST_TOKEN,
  type IPostsByUserIdRequestService,
} from '../../../domain/services/posts-by-user-id-request.service';
import { PostConnection } from '../../../domain/interfaces/post-connection';

@QueryHandler(GetPostsByUserIdQuery)
export class GetPostsByUserIdHandler
  implements IQueryHandler<GetPostsByUserIdQuery>
{
  constructor(
    @Inject(POSTS_BY_USER_ID_REQUEST_TOKEN)
    private readonly postsByUserIdRequestService: IPostsByUserIdRequestService,
  ) {}

  async execute(query: GetPostsByUserIdQuery): Promise<PostConnection> {
    return this.postsByUserIdRequestService.getByUserId(query.userId);
  }
}
