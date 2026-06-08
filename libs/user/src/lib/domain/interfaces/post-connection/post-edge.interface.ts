import { Post } from './post.interface';

export interface PostEdge {
  cursor?: string | null;
  node: Post;
}
