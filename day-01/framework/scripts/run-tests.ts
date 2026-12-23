import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

const usage = `Usage: npm test -- [options] [feature files]
  --env <qa|stage|prod>                  environment (default: qa)
  --browser <chromium|firefox|webkit>    browser (default: set by the environment)
  --headed | --headless                  show or hide the browser (default: headless)
  --retries <number>                     retries for a failed scenario (default: 1)
  --tags <expression>                    Cucumber tag expression, e.g. "@smoke"`;

async function main(): Promise<number> {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      env: { type: 'string' },
      browser: { type: 'string' },
      headed: { type: 'boolean' },
      headless: { type: 'boolean' },
      retries: { type: 'string' },
      tags: { type: 'string' },
      help: { type: 'boolean' },
    },
  });

  if (values.help) {
    console.log(usage);
    return 0;
  }
  if (values.headed && values.headless) {
    throw new Error('Use either --headed or --headless, not both.');
  }

  // Command line options win over environment variables that are already set.
  if (values.env !== undefined) process.env.TEST_ENV = values.env;
  if (values.browser !== undefined) process.env.TEST_BROWSER = values.browser;
  if (values.retries !== undefined) process.env.TEST_RETRIES = values.retries;
  if (values.headed) process.env.TEST_HEADLESS = 'false';
  if (values.headless) process.env.TEST_HEADLESS = 'true';

  // Loaded here because it reads the variables set above.
  const { config } = await import('../config/index.js');

  const root = path.resolve(__dirname, '..');
  // Remove the previous results so the folder only describes this run.
  rmSync(path.join(root, config.paths.reportDir), { recursive: true, force: true });

  const cucumber = path.join(root, 'node_modules', '@cucumber', 'cucumber', 'bin', 'cucumber.js');
  const args = [cucumber, ...(values.tags ? ['--tags', values.tags] : []), ...positionals];
  const result = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;

  console.log(`Report: ${config.paths.htmlReport}`);
  return result.status ?? 1;
}

main().then(
  (code) => {
    process.exitCode = code;
  },
  (error: Error) => {
    console.error(`${error.message}\n\n${usage}`);
    process.exitCode = 2;
  },
);
