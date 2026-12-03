const { getDefaultConfig } = require('expo/metro-config');

// Resolve workspace packages (@sms-pro/*) through their "exports" field
// (src/index.ts) instead of the unbuilt "main" (dist/index.js).
const config = getDefaultConfig(__dirname);
config.resolver.unstable_enablePackageExports = true;

module.exports = config;
