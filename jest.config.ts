import type { JestConfigWithTsJest } from 'ts-jest'

const config: JestConfigWithTsJest = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {}]
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts']
}

export default config
