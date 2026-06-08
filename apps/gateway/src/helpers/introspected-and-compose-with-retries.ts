import { IntrospectAndCompose } from '@apollo/gateway';
import {
  SupergraphSdlHookOptions,
  SupergraphSdlUpdateFunction,
} from '@apollo/gateway/dist/config';
import { Logger } from '@nestjs/common';

import * as fs from 'fs';

export class IntrospectWithComposeWithRetries extends IntrospectAndCompose {
  private logger = new Logger(IntrospectWithComposeWithRetries.name);
  private saveSdlToFile(sdl: string) {
    if (typeof sdl === 'string') {
      fs.writeFileSync('schema.graphql', sdl);
    }
  }
  override async initialize({
    update,
    getDataSource,
    healthCheck,
  }: SupergraphSdlHookOptions): Promise<{
    supergraphSdl: string;
    cleanup: () => Promise<void>;
  }> {
    const newUpdate: SupergraphSdlUpdateFunction = async (newSdl) => {
      this.logger.log('Updating supergraph SDL');
      this.saveSdlToFile(newSdl);
      return update(newSdl);
    };

    let attempts = 0;
    let initialized: {
      supergraphSdl: string;
      cleanup: () => Promise<void>;
    } | null = null;
    while (!initialized) {
      try {
        initialized = await super.initialize({
          update: newUpdate,
          getDataSource,
          healthCheck,
        });
        this.saveSdlToFile(initialized.supergraphSdl);
      } catch (err) {
        if (++attempts >= 5) {
          throw new Error(
            'Failed to initialize supergraph SDL after 5 attempts',
          );
        }
        this.logger.warn(
          `Attempt ${attempts} to initialize supergraph SDL failed: ${err}. Retrying...`,
        );
        await new Promise((resolve) => setTimeout(resolve, 5000)); // Wait for 2 seconds before retrying
      }
    }
    return initialized;
  }
}
