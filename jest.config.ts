import type { Config } from 'jest';

const config: Config = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    roots: ['<rootDir>/tests'],
    setupFiles: ['<rootDir>/tests/setup-env.ts'],
    setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
    maxWorkers: 1 // Limit to 1 worker to avoid database connection issues
};

export default config;
