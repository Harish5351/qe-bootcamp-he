export const browserNames = ['chromium', 'firefox', 'webkit'] as const;
export type BrowserName = (typeof browserNames)[number];

export interface Environment {
  baseUrl: string;
  /** Used when no browser is chosen on the command line. */
  defaultBrowser: BrowserName;
  /** All values are in milliseconds. */
  timeouts: {
    /** Upper limit for one Cucumber step or hook. Keep it above the others. */
    step: number;
    navigation: number;
    action: number;
    expect: number;
  };
}

export const environments = {
  qa: {
    // PLACEHOLDER: points at the public site until a real QA URL exists.
    baseUrl: 'https://www.demoblaze.com/',
    defaultBrowser: 'chromium',
    timeouts: { step: 60_000, navigation: 45_000, action: 15_000, expect: 10_000 },
  },
  stage: {
    // PLACEHOLDER: points at the public site until a real stage URL exists.
    baseUrl: 'https://www.demoblaze.com/',
    defaultBrowser: 'chromium',
    timeouts: { step: 60_000, navigation: 40_000, action: 12_000, expect: 10_000 },
  },
  prod: {
    baseUrl: 'https://www.demoblaze.com/',
    defaultBrowser: 'chromium',
    timeouts: { step: 45_000, navigation: 30_000, action: 10_000, expect: 8_000 },
  },
} satisfies Record<string, Environment>;

export type EnvironmentName = keyof typeof environments;
