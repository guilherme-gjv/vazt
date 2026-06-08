import { Module } from '@nestjs/common';
import { DatabaseModule } from '@desafiov3/database';
import { UserSchema } from './database/entities/user.entity';
import { USER_POST_REQUEST_TOKEN } from '../domain/services/user-post-request.service';
import { UserPostRequestWordpressService } from './services/wordpress/user-post-request-wordpress.service';
import { POSTS_BY_USER_ID_REQUEST_TOKEN } from '../domain/services/posts-by-user-id-request.service';
import { PostsByUserIdRequestWordpressService } from './services/wordpress/posts-by-saveduserid-request-wordpress.service';

@Module({
  imports: [DatabaseModule.forFeature([UserSchema], 'pg')],
  controllers: [],
  providers: [
    {
      provide: USER_POST_REQUEST_TOKEN,
      useClass: UserPostRequestWordpressService,
    },
    {
      provide: POSTS_BY_USER_ID_REQUEST_TOKEN,
      useClass: PostsByUserIdRequestWordpressService,
    },
  ],
  exports: [
    DatabaseModule.forFeature([UserSchema], 'pg'),
    USER_POST_REQUEST_TOKEN,
    POSTS_BY_USER_ID_REQUEST_TOKEN,
  ],
})
export class UserInfrastructureModule {}

