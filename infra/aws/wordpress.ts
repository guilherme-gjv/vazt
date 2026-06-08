import { dns, wpDomain } from '../domain';
import { vpc, cluster } from './database';

export const wpDatabase = new sst.aws.Mysql('WordPressDatabase', {
  vpc,
  version: '8.0.46',
});

const wpJwtAuthSecret = process.env.WP_APPLICATION_TOKEN;

const wpContentEfs = new sst.aws.Efs('WpContentEfs', {
  vpc,
});

export const wordpress = new sst.aws.Service('WordPress', {
  cluster,
  link: [wpDatabase],
  wait: true,
  image: {
    context: '.',
    dockerfile: 'docker/wordpress/Dockerfile',
  },
  environment: {
    WORDPRESS_DB_HOST: wpDatabase.host,
    WORDPRESS_DB_USER: wpDatabase.username,
    WORDPRESS_DB_PASSWORD: wpDatabase.password,
    WORDPRESS_DB_NAME: wpDatabase.database,
    WORDPRESS_URL: `https://${wpDomain}`,
    WORDPRESS_CONFIG_EXTRA: $interpolate`
        define('GRAPHQL_DEBUG', true);
        define('WP_ENVIRONMENT_TYPE', 'production');
        define('GRAPHQL_JWT_AUTH_SECRET_KEY', '${wpJwtAuthSecret}');
    `,
  },
  volumes: [
    {
      efs: wpContentEfs,
      path: '/var/www/html/wp-content',
    },
  ],
  loadBalancer: {
    domain: {
      name: 'wp.juncosoft.com',
      dns,
    },
    ports: [
      { listen: '80/http', forward: '80/http' },
      { listen: '443/https', forward: '80/http' },
    ],
    health: {
      '80/http': {
        path: '/',
        interval: '120 seconds',
        timeout: '30 seconds',
        healthyThreshold: 2,
        unhealthyThreshold: 3,
      },
    },
  },
});

export const phpMyAdmin = new sst.aws.Service('PhpMyAdmin', {
  cluster,
  image: 'phpmyadmin/phpmyadmin',
  environment: {
    PMA_HOST: wpDatabase.host,
    MYSQL_PASSWORD: wpDatabase.password,
    MYSQL_USER: wpDatabase.username,
  },
  loadBalancer: {
    domain: {
      name: 'phpmyadmin.juncosoft.com',
      dns,
    },
    ports: [
      {
        listen: '80/http',
        forward: '80/http',
      },
      {
        listen: '443/https',
        forward: '80/http',
      },
    ],
  },
});
