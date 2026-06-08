import { MikroOrmModule } from '@mikro-orm/nestjs';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Global()
@Module({
  imports: [
    ConfigModule,
    MikroOrmModule.forRootAsync({
      contextName: 'pg',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const postgresUrl =
          config.get<string>('POSTGRES_URL') || process.env.POSTGRES_URL;
        return {
          driver: PostgreSqlDriver,

          clientUrl: postgresUrl,
          autoLoadEntities: true,
          registerRequestContext: false,
        };
      },
    }),
    MikroOrmModule.forMiddleware(),
  ],
  // exports: [MikroOrmModule],
  exports: [],
})
export class DatabaseModule {
  static forFeature = MikroOrmModule.forFeature;
}
