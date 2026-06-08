/* eslint-disable @typescript-eslint/triple-slash-reference */
/// <reference path="./.sst/platform/config.d.ts" />
export default $config({
  app(input) {
    return {
      name: 'desafiov3',
      removal: input?.stage === 'production' ? 'retain' : 'remove',
      protect: ['production'].includes(input?.stage),
      home: 'aws',
      providers: {
        cloudflare: { package: '@pulumi/cloudflare', version: '6.15.0' },
      },
    };
  },
  async run() {
    const { web } = await import('./infra/aws/web');

    await import('./infra/aws/database');
    const { userService } = await import('./infra/aws/user');
    const { wordpress } = await import('./infra/aws/wordpress');
    const { gatewayService } = await import('./infra/aws/gateway');
    const { phpMyAdmin } = await import('./infra/aws/wordpress');
    const { mcpService } = await import('./infra/aws/mcp');
    // await import('./infra/aws/migrator');
    return {
      WordPress: wordpress.url,
      Gateway: gatewayService.url,
      User: userService.url,
      PhpMyAdmin: phpMyAdmin.url,
      MCP: mcpService.url,
      Web: web.url,
    };
  },
});
