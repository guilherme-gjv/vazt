/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class User {
  id: string;
  name: string;
  email: string;
  emailVerified?: Nullable<boolean>;
  image?: Nullable<string>;
  createdAt: DateTime;
  updatedAt?: Nullable<DateTime>;
  posts?: Nullable<UserToPostConnection>;
}

export class UserToPostConnection {
  edges: UserToPostConnectionEdge[];
  nodes: Post[];
  pageInfo: UserToPostConnectionPageInfo;
}

export class UserToPostConnectionPageInfo {
  endCursor?: Nullable<string>;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  offsetPagination?: Nullable<OffsetPaginationPageInfo>;
  startCursor?: Nullable<string>;
}

export class OffsetPaginationPageInfo {
  hasMore?: Nullable<boolean>;
  hasPrevious?: Nullable<boolean>;
  total?: Nullable<number>;
}

export class UserToPostConnectionEdge {
  cursor?: Nullable<string>;
  node: Post;
}

export class Post {
  databaseId: number;
  saveduserid?: Nullable<string>;
  user?: Nullable<User>;
}

export abstract class IQuery {
  abstract user(id: string): Nullable<User> | Promise<Nullable<User>>;
}

export type DateTime = any;
type Nullable<T> = T | null;
