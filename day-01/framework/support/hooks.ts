import { mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { After, AfterAll, Before, BeforeAll, setDefaultTimeout, Status } from '@cucumber/cucumber';
import type { ITestCaseHookParameter } from '@cucumber/cucumber';
import * as playwright from '@playwright/test';
import type { Browser } from '@playwright/test';
import { config } from '../config';
import { loadScenarioData } from './testData';
import type { CustomWorld } from './world';

setDefaultTimeout(config.timeouts.step);

let browser: Browser | undefined;
let recordingDir: string | undefined;
const attempts = new Map<string, number>();

BeforeAll(async function () {
  // Videos are recorded here first. Only those of failed attempts are kept.
  recordingDir = mkdtempSync(path.join(os.tmpdir(), 'ui-tests-'));
  browser = await playwright[config.browser].launch({ headless: config.headless });
  console.log(
    `Environment: ${config.environmentName} (${config.baseUrl}) | ` +
      `Browser: ${browser.browserType().name()} ${browser.version()} | ` +
      `Headless: ${config.headless} | Retries: ${config.retries}`,
  );
});

Before(async function (this: CustomWorld, { pickle }: ITestCaseHookParameter) {
  attempts.set(pickle.id, (attempts.get(pickle.id) ?? 0) + 1);
  this.data = loadScenarioData(pickle.uri, pickle.name);

  this.context = await browser!.newContext({
    baseURL: config.baseUrl,
    recordVideo: { dir: recordingDir! },
  });
  this.context.setDefaultTimeout(config.timeouts.action);
  this.context.setDefaultNavigationTimeout(config.timeouts.navigation);
  this.openPages(await this.context.newPage());
});

After(async function (this: CustomWorld, { pickle, result }: ITestCaseHookParameter) {
  if (!this.context) return;

  const failed = result?.status !== Status.PASSED && result?.status !== Status.SKIPPED;
  const name = artifactName(pickle);
  const video = this.page?.video();

  try {
    if (failed && this.page) {
      const screenshot = await this.page.screenshot({
        path: path.join(config.paths.screenshots, `${name}.png`),
        fullPage: true,
      });
      this.attach(screenshot, 'image/png');
    }
  } finally {
    // The video file is only complete once the context is closed.
    await this.context.close();
    if (video && failed) {
      const videoPath = path.join(config.paths.videos, `${name}.webm`);
      await video.saveAs(videoPath);
      this.log(`Video: ${videoPath}`);
    }
    await video?.delete();
  }
});

AfterAll(async function () {
  await browser?.close();
  if (recordingDir) rmSync(recordingDir, { recursive: true, force: true });
});

/** The attempt number stops a retry from overwriting earlier files. */
function artifactName({ id, uri, name }: ITestCaseHookParameter['pickle']): string {
  const feature = path.basename(uri, '.feature');
  const slug = `${feature}-${name}`.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 100);
  // The short id separates scenario outline rows that share a name.
  return `${slug}-${id.slice(0, 8)}-attempt-${attempts.get(id)}`;
}
