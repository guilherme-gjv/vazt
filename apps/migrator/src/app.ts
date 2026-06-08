import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { fs } from '@mikro-orm/core/fs-utils';

// Patch MikroORM fs.resolveGlob and fs.glob to handle undefined cwd, which causes issues with tinyglobby in bundled environments
const originalResolveGlob = fs.resolveGlob.bind(fs);
fs.resolveGlob = (input: any, cwd?: string) => {
  return originalResolveGlob(input, cwd ?? process.cwd());
};

const originalGlob = fs.glob.bind(fs);
fs.glob = (input: any, cwd?: string) => {
  return originalGlob(input, cwd ?? process.cwd());
};

export async function bootstrap() {
  process.env['IS_MIGRATOR'] = 'true';
  const app = await NestFactory.createApplicationContext(AppModule);
  app.enableShutdownHooks();
  await app.init();
  return app;
}
