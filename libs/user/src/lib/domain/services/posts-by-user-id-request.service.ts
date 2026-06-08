import { PostConnection } from '../interfaces/post-connection';

export interface IPostsByUserIdRequestService {
  getByUserId(userId: string): Promise<PostConnection>;
}

export const POSTS_BY_USER_ID_REQUEST_TOKEN = 'POSTS_BY_USER_ID_REQUEST_TOKEN';
