import 'dotenv/config';
export const domain = process.env.DOMAIN;

export const dns = sst.cloudflare.dns({
  zone: process.env.CLOUDFLARE_ZONE_ID,
  transform: {
    record: (args: { allowOverwrite?: boolean }) => {
      args.allowOverwrite = true;
    },
  },
});

export const gatewayDomain = `gateway.${domain}`;
export const userServiceDomain = `user-service.${domain}`;
export const blogDomain = `blog.${domain}`;
export const wpDomain = `wp.${domain}`;
export const phpMyAdminDomain = `phpmyadmin.${domain}`;
export const mcpDomain = `mcp.${domain}`;
