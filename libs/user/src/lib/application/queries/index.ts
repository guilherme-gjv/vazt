import { GetUserHandler } from './handlers/get-user.handler';
import { GetPostsByUserIdHandler } from './handlers/get-user-posts.handler';
export * from '../queries/get-user.query';
export * from './get-posts-by-user-id.query';

export const Queries = [GetUserHandler, GetPostsByUserIdHandler];

