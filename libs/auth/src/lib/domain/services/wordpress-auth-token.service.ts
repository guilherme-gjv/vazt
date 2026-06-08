export const WORDPRESS_AUTH_TOKEN = 'WORDPRESS_AUTH_TOKEN';

export interface IWordpressAuthTokenService {
  refreshToken(refreshToken: string): Promise<string>;
}
