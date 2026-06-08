export interface IUserPostRequestService {
  sync(input: { id: string; email: string; username: string }): Promise<void>;
}

export const USER_POST_REQUEST_TOKEN = 'USER_POST_REQUEST_TOKEN';
