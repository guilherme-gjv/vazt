export type WordpressSession = {
  session: {
    id: string;
    wordpressAuthToken: string;
    wordpressRefreshToken: string;
    wordpressExpiresAt: Date;
  };
} | null;
