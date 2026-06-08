import { Module } from '@nestjs/common';
import { DatabaseModule } from '@desafiov3/database';
import {
  BetterAuthFactory,
  BetterAuthInstance,
} from './factories/better-auth.factory';
import { UserInfrastructureModule } from '@desafiov3/user';
import { ConfigModule } from '@nestjs/config';
import { AuthModule as BetterAuthModule } from '@thallesp/nestjs-better-auth';
import { BetterAuthDatabaseAdapterFactory } from './factories/better-auth-database.factory';
import { AccountSchema } from './database/entities/account.entity';
import { VerificationSchema } from './database/entities/verification.entity';
import { SessionSchema } from './database/entities/session.entity';
import { JwksSchema } from './database/entities/jwks.entity';
import { OAuthClientSchema } from './database/entities/oauth-client.entity';
import { OAuthRefreshTokenSchema } from './database/entities/oauth-refresh-token.entity';
import { OAuthAccessTokenSchema } from './database/entities/oauth-access-token.entity';
import { OAuthConsentSchema } from './database/entities/oauth-consent.entity';
import { CqrsModule } from '@nestjs/cqrs';
import { AuthUserDatabaseHook } from './database/hooks/auth-user-database.hook';
import { AuthSessionDatabaseHook } from './database/hooks/auth-session-database.hook';
import { LOGIN_REQUEST_TOKEN } from '../domain/services/login-request.service';
import { LoginRequestWordpressService } from './services/wordpress/login-request-wordpress.service';
import { WORDPRESS_AUTH_TOKEN } from '../domain/services/wordpress-auth-token.service';
import { WordpressAuthService } from './services/wordpress/wordpress-auth.service';
import { WordpressTokenService } from './services/wordpress-token.service';
import { JwtService } from '@nestjs/jwt';
import { AuthAccountDatabaseHook } from './database/hooks/auth-account-database.hook';
import { REQUEST_IDENTITY_TOKEN } from '../domain/services/request-identity.service';
import { RequestIdentityService } from './services/request-identity.service';

@Module({
  imports: [
    UserInfrastructureModule,
    BetterAuthModule.forRootAsync({
      imports: [
        ConfigModule,
        DatabaseModule.forFeature(
          {
            entities: [
              AccountSchema,
              SessionSchema,
              VerificationSchema,
              JwksSchema,
              OAuthClientSchema,
              OAuthRefreshTokenSchema,
              OAuthAccessTokenSchema,
              OAuthConsentSchema,
            ],
          },
          'pg',
        ),
        UserInfrastructureModule,
      ],
      provideInjectionTokensFrom: [
        BetterAuthFactory,
        BetterAuthDatabaseAdapterFactory,
      ],
      useFactory(betterAuth: BetterAuthInstance) {
        return {
          auth: betterAuth,
          disableTrustedOriginsCors: true,
        };
      },
      inject: [BetterAuthFactory.provide],
    }),
    CqrsModule.forRoot(),
  ],
  providers: [
    AuthUserDatabaseHook,
    AuthSessionDatabaseHook,
    AuthAccountDatabaseHook,
    JwtService,
    { provide: LOGIN_REQUEST_TOKEN, useClass: LoginRequestWordpressService },
    { provide: WORDPRESS_AUTH_TOKEN, useClass: WordpressAuthService },
    { provide: REQUEST_IDENTITY_TOKEN, useClass: RequestIdentityService },
    WordpressTokenService,
  ],
  exports: [
    BetterAuthModule,
    WordpressTokenService,
    LOGIN_REQUEST_TOKEN,
    REQUEST_IDENTITY_TOKEN,
  ],
})
export class AuthInfrastructureModule {}
