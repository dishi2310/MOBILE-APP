module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'node',
  transformIgnorePatterns: [
    'node_modules/(?!(jest-?react-native|@react-native|expo|@expo|react-native|@testing-library/react-native))',
  ],
};

