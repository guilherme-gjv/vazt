import { PageInfo } from './page-info.interface';
import { Post } from './post.interface';
import { PostEdge } from './post-edge.interface';

export interface PostConnection {
  edges: PostEdge[];
  nodes: Post[];
  pageInfo: PageInfo;
}
