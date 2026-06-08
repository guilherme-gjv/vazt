import { Controller, Get, Req, Res } from '@nestjs/common';
import type { Response } from 'express';
import { Readable } from 'stream';
import { BetterAuthInstance } from './infrastructure/factories/better-auth.factory';
import { AllowAnonymous, AuthService } from '@thallesp/nestjs-better-auth';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService<BetterAuthInstance>) {}

  @Get('auth-api/openapi')
  @AllowAnonymous()
  async getDocs(@Req() request: Request, @Res() response: Response) {
    const betterAuthDocument =
      await this.authService.api.generateOpenAPISchema();

    betterAuthDocument.components.securitySchemes.openId = {
      type: 'openIdConnect',
      openIdConnectUrl: `${process.env.BASE_URL}/.well-known/openid-configuration`,
    };

    const stream = Readable.from(JSON.stringify(betterAuthDocument));
    stream.pipe(response);
  }
}
