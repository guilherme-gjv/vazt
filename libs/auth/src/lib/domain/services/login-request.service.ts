import { ILoginResponse } from '../interfaces/login-response.interface';

export const LOGIN_REQUEST_TOKEN = 'LOGIN_REQUEST_TOKEN';

export interface ILoginRequestService {
  login(username: string): Promise<ILoginResponse>;
}
