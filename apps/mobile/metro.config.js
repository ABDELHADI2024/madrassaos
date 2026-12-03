const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Expo SDK 52+ detects pnpm workspaces and supplies Metro's monorepo defaults.
// Keep package exports enabled for the @sms-pro/* workspace packages.
config.resolver.unstable_enablePackageExports = true;

module.exports = config;
