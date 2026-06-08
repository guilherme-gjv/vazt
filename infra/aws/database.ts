export const vpc = new sst.aws.Vpc('Vpc', {
  nat: 'ec2',
  bastion: true,
});

export const database = new sst.aws.Postgres('Database', {
  vpc,
});

export const cluster = new sst.aws.Cluster('Cluster', {
  vpc,
});

export const DATABASE_URL = $interpolate`postgresql://${database.username}:${database.password}@${database.host}:${database.port}/${database.database}`;

if (!$dev) {
  new sst.x.DevCommand('DatabaseSetup', {
    link: [database],
    environment: {
      POSTGRES_URL: DATABASE_URL,
    },
    dev: {
      autostart: true,
      command: 'pnpm db:setup',
    },
  });
}
