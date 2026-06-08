import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AppService } from './app.service';
import { AllowAnonymous } from '@desafiov3/auth';
import { serverClient } from '../server-client';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @AllowAnonymous()
  @Get()
  getData() {
    return this.appService.getData();
  }

  // ALB/ECS health check target (see infra/aws/gateway.ts → loadBalancer.health).
  // Must stay anonymous and independent of GraphQL supergraph composition so the
  // target reports healthy as soon as the HTTP server is listening.
  @AllowAnonymous()
  @Get('health')
  getHealth() {
    return { status: 'ok' };
  }

  @AllowAnonymous()
  @Get('docs')
  getDocs() {
    return this.appService.getDocs();
  }

  // OAuth 2.0 Authorization Server Metadata (RFC 8414)
  // Handles both the bare path and the path-insertion variant that Apollo MCP Server probes:
  //   GET /.well-known/oauth-authorization-server
  //   GET /.well-known/oauth-authorization-server/api/auth  ← RFC 8414 path-insertion
  @AllowAnonymous()
  @Get([
    '.well-known/oauth-authorization-server',
    '.well-known/oauth-authorization-server/*path',
  ])
  async oauthAuthServerMetadata(@Res() res: Response) {
    const metadata = await this.appService.getOAuthServerConfig();
    res.header('Access-Control-Allow-Origin', '*').json(metadata);
  }

  // OpenID Connect Discovery
  // Handles both bare path and path-insertion variant:
  //   GET /.well-known/openid-configuration
  //   GET /.well-known/openid-configuration/api/auth
  @AllowAnonymous()
  @Get([
    '.well-known/openid-configuration',
    '.well-known/openid-configuration/*path',
  ])
  async openIdConfiguration(@Res() res: Response) {
    const metadata = await this.appService.getOpenIdConfig();
    res.header('Access-Control-Allow-Origin', '*').json(metadata);
  }

  // OAuth 2.0 Protected Resource Metadata (RFC 9728 / MCP spec)
  // Tells MCP clients which authorization server protects this API.
  //   GET /.well-known/oauth-protected-resource
  //   GET /.well-known/oauth-protected-resource/api/auth  ← path-insertion variant
  @AllowAnonymous()
  @Get([
    '.well-known/oauth-protected-resource',
    '.well-known/oauth-protected-resource/*path',
  ])
  async oauthProtectedResource(@Res() res: Response) {
    const metadata = await serverClient.getProtectedResourceMetadata({
      resource: process.env.BASE_URL!,
      authorization_servers: [process.env.BASE_URL!],
    });
    res.header('Access-Control-Allow-Origin', '*').json(metadata);
  }
}
