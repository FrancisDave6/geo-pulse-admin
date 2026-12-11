module.exports = {
    testEnvironment: 'jsdom',
    testMatch: ['<rootDir>/resources/js/**/*.test.ts?(x)'],
    setupFilesAfterEnv: ['<rootDir>/tests/jest.setup.tsx'],
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/resources/js/$1',
    },
    transform: {
        '^.+\\.tsx?$': [
            'ts-jest',
            {
                tsconfig: {
                    module: 'CommonJS',
                    jsx: 'react-jsx',
                    esModuleInterop: true,
                },
            },
        ],
    },
};
