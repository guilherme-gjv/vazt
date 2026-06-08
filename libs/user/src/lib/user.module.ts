import { Module } from '@nestjs/common';
import { UserResolver } from './graphql/user.resolver';
import { PostResolver } from './graphql/post.resolver';
import { UserApplicationModule } from './application/user-application.module';

@Module({
  imports: [UserApplicationModule],
  controllers: [],
  providers: [UserResolver, PostResolver],
  exports: [],
})
export class UserModule {}
