import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(__dirname, '..');

/** Test data for one scenario. */
export class ScenarioData {
  constructor(
    private readonly values: Record<string, unknown>,
    private readonly source: string,
  ) {}

  get<T>(key: string): T {
    if (!Object.hasOwn(this.values, key)) {
      throw new Error(`Test data "${key}" is missing in ${this.source}.`);
    }
    return this.values[key] as T;
  }
}

/** features/a/b.feature reads testdata/a/b.json and uses the entry named after the scenario. */
export function loadScenarioData(featureUri: string, scenarioName: string): ScenarioData {
  const feature = path.relative(path.join(root, 'features'), path.resolve(root, featureUri));
  const file = path.join('testdata', feature.replace(/\.feature$/, '.json'));
  const fullPath = path.join(root, file);

  if (!existsSync(fullPath)) {
    throw new Error(`Test data file ${file} is missing. It is needed by ${featureUri}.`);
  }

  let scenarios: Record<string, Record<string, unknown>>;
  try {
    scenarios = JSON.parse(readFileSync(fullPath, 'utf8'));
  } catch (error) {
    throw new Error(`Test data file ${file} is not valid JSON: ${(error as Error).message}`);
  }

  if (!Object.hasOwn(scenarios, scenarioName)) {
    throw new Error(`Test data for scenario "${scenarioName}" is missing in ${file}.`);
  }
  return new ScenarioData(scenarios[scenarioName], `${file} > "${scenarioName}"`);
}
