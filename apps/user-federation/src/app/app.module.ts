import { join } from 'path';
import { Module } from '@nestjs/common';
import { AuthModule } from '@desafiov3/auth';
import { DatabaseModule } from '@desafiov3/database';
import { CqrsModule } from '@nestjs/cqrs';
import { GraphQLModule } from '@nestjs/graphql';
import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from '@desafiov3/user';

import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    GraphQLModule.forRoot<ApolloFederationDriverConfig>({
      driver: ApolloFederationDriver,
      typePaths: [
        join(__dirname, 'graphql/user/src/**/*.graphql'),
        join(__dirname, 'graphql/auth/src/**/*.graphql'),
      ],
      // typePaths: [join(__dirname, 'graphql/**/*.graphql')],
      context: ({ req, res }: { req: Request; res: Response }) => ({
        req,
        res,
      }),
      graphiql: true,
      playground: {
        settings: {
          'request.credentials': 'include',
        },
      },
    }),
    DatabaseModule,
    CqrsModule.forRoot(),
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
  exports: [],
})
export class AppModule {}
