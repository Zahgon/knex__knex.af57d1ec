const Client = require('../../client');
const { SUPPORTED_CLIENTS } = require('../../constants');

const parseConnection = require('./parse-connection');
const { getDialectByNameOrAlias } = require('../../dialects');

function resolveConfig(config) {
  let Dialect;
  let resolvedConfig;

  const parsedConfig =
    typeof config === 'string'
      ? Object.assign(parseConnection(config), arguments[2])
      : config;

  if (
    arguments.length === 0 ||
    (!parsedConfig.client && !parsedConfig.dialect)
  ) {
    Dialect = Client;
  }
  else if (typeof parsedConfig.client === 'function') {
    Dialect = parsedConfig.client;
  }
  else {
    const clientName = parsedConfig.client || parsedConfig.dialect;

    Dialect = getDialectByNameOrAlias(clientName);
  }

  if (typeof parsedConfig.connection === 'string') {
    resolvedConfig = Object.assign({}, parsedConfig, {
      connection: parseConnection(parsedConfig.connection).connection,
    });
  } else {
    resolvedConfig = Object.assign({}, parsedConfig);
  }

  return {
    resolvedConfig,
    Dialect,
  };
}

module.exports = {
  resolveConfig,
};
