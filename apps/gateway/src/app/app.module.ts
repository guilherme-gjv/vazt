import { forwardRef, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SubgraphCredentialsService } from './services/subgraph-credentials.service';
import { SUBGRAPH_CREDENTIALS_TOKEN } from './services/subgraph-credentials.interface';
import { AuthModule } from '@desafiov3/auth';
import { AiModule } from '@desafiov3/ai';
import { DatabaseModule } from '@desafiov3/database';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloGatewayDriver, ApolloGatewayDriverConfig } from '@nestjs/apollo';
import { ServiceEndpointDefinition } from '@apollo/gateway';
import { IntrospectWithComposeWithRetries } from '../helpers/introspected-and-compose-with-retries';

import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    DatabaseModule,
    AiModule,
    GraphQLModule.forRootAsync<ApolloGatewayDriverConfig>({
      imports: [forwardRef(() => AppModule)],
      driver: ApolloGatewayDriver,
      useFactory: async (appService: AppService) => ({
        gateway: {
          buildService: (serviceDefinition: ServiceEndpointDefinition) =>
            appService.buildService(serviceDefinition),
          supergraphSdl: new IntrospectWithComposeWithRetries({
            subgraphs: [
              {
                name: 'users',
                url:
                  process.env.USER_SERVICE_URL ||
                  'http://localhost:3334/graphql',
              },
              {
                name: 'posts',
                url:
                  process.env.WP_GRAPHQL_URL || 'http://localhost:8080/graphql',
              },
            ],
          }),
        },
        server: {
          graphiql: true,
          playground: {
            settings: {
              'request.credentials': 'include',
            },
          },
        },
      }),
      inject: [AppService],
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: SUBGRAPH_CREDENTIALS_TOKEN, useClass: SubgraphCredentialsService },
  ],
  exports: [AuthModule, AppService],
})
export class AppModule {}
