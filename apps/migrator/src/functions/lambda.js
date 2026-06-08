const { migrateSystem } = require('../main.js');

const handler = async (data) => {
  await migrateSystem();
};

module.exports = {
  handler,
};
