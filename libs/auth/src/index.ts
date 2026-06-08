export { AuthModule } from './lib/auth.module';
export * from '@thallesp/nestjs-better-auth';
export * from './lib/infrastructure';
export { WordpressTokenService } from './lib/infrastructure/services/wordpress-token.service';
export {
  REQUEST_IDENTITY_TOKEN,
  type IRequestIdentityService,
} from './lib/domain/services/request-identity.service';
