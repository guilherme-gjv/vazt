import { Logger } from '@nestjs/common';
import { bootstrap } from './server';

bootstrap().then(async (app) => {
  const port = process.env.PORT || 3334;
  await app.listen(port);
  Logger.log(`🚀 Application is running on: http://localhost:${port}`);
});
