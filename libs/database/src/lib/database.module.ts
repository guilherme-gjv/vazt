import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    MikroOrmModule.forRootAsync({
      contextName: 'pg',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgresql',
        dbName: config.get('DATABASE_NAME'),
        entities: ['./dist/entities'],
        entitiesTs: ['./src/entities'],
      }),
    }),
  ],
  controllers: [],
  providers: [],
  exports: [MikroOrmModule],
})
export class DesafioDatabaseModule {}
