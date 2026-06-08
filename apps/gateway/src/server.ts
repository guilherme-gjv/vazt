import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { configure as serverlessExpress } from '@codegenie/serverless-express';

export async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const primaryOrigin =
    process.env.NEXT_PUBLIC_WEB_BASE_URL || 'http://localhost:3000';
  const extraOrigins = (process.env.CORS_EXTRA_ORIGINS || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  app.enableCors({
    origin: [primaryOrigin, ...extraOrigins],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'mcp-protocol-version'],
  });

  return app;
}

export async function bootstrapHandler() {
  const app = await bootstrap();
  await app.init();
  const expressApp = app.getHttpAdapter().getInstance();
  return serverlessExpress({ app: expressApp });
}
