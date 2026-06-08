import { dns } from '../domain';
import { userService } from './user';

export const userRouter = new sst.aws.Router('UserRouter', {
  domain: {
    name: 'user-service.juncosoft.com',
    dns,
  },
  routes: {
    '/*': userService.url,
  },
});
