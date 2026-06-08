const { bootstrapHandler } = require('../server');

let cachedServer;

const handler = async (event, context) => {
  if (!cachedServer) {
    cachedServer = await bootstrapHandler();
  }
  return cachedServer(event, context);
};

module.exports = { handler };
