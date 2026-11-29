module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'jsdom',
  transformIgnorePatterns: [
    'node_modules/(?!(jest-?react-native|@react-native|expo|@expo|react-native|@testing-library|@testing-library/react-native))',
  ],
  setupFilesAfterEnv: ['@testing-library/react-native/extend-expect'],
};
