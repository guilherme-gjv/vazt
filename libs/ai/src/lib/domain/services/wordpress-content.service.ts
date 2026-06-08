export const WORDPRESS_CONTENT_SERVICE_TOKEN = Symbol(
  'IWordpressContentService',
);

export interface IWordpressContentService {
  deletePost(id: string): Promise<void>;
  deleteCategory(id: string): Promise<void>;
}
