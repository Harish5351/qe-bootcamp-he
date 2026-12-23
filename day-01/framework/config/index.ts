import { existsSync } from 'node:fs';
import path from 'node:path';
import { browserNames, environments } from './environments';
import type { Environment, EnvironmentName } from './environments';

// Values that are already set in the environment win over the .env file.
const envFile = path.resolve(__dirname, '..', '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

function choose<T extends string>(variable: string, allowed: readonly T[], fallback: T): T {
  const value = process.env[variable] || fallback;
  if (!allowed.includes(value as T)) {
    throw new Error(`Invalid ${variable} "${value}". Use one of: ${allowed.join(', ')}.`);
  }
  return value as T;
}

function readRetries(): number {
  const value = process.env.TEST_RETRIES || '1';
  if (!/^\d+$/.test(value)) {
    throw new Error(`Invalid TEST_RETRIES "${value}". Use a whole number, 0 or higher.`);
  }
  return Number(value);
}

/** The dedicated test account. Only scenarios that log in need it. */
export function testAccount(): { username: string; password: string } {
  const username = process.env.TEST_USERNAME;
  const password = process.env.TEST_PASSWORD;
  if (!username || !password) {
    throw new Error('Set TEST_USERNAME and TEST_PASSWORD, or add them to .env. See the README.');
  }
  return { username, password };
}

const environmentName = choose(
  'TEST_ENV',
  Object.keys(environments) as EnvironmentName[],
  'qa',
);
const environment: Environment = environments[environmentName];
const browser = choose('TEST_BROWSER', browserNames, environment.defaultBrowser);

// Each environment and browser pair has its own folder, so their runs don't clash.
const reportDir = path.posix.join('reports', `${environmentName}-${browser}`);

export const config = {
  environmentName,
  baseUrl: environment.baseUrl,
  timeouts: environment.timeouts,
  browser,
  headless: choose('TEST_HEADLESS', ['true', 'false'], 'true') === 'true',
  retries: readRetries(),
  paths: {
    reportDir,
    htmlReport: `${reportDir}/cucumber-report.html`,
    screenshots: `${reportDir}/screenshots`,
    videos: `${reportDir}/videos`,
  },
};
