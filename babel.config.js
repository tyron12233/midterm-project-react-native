// Placeholder to ensure reanimated is babel configured
// This normally requires babel.config.js update but expo might handle it automatically with recent versions
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-reanimated/plugin'],
  };
};
