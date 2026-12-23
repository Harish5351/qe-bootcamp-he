import type { Locator, Page } from '@playwright/test';

type Role = Parameters<Page['getByRole']>[0];

/** One entry in a locators/*.json file. */
export type LocatorDefinition = { role: string; name: string } | { css: string };

/** Turns a JSON definition into a locator, replacing {placeholders} with values. */
export function resolveLocator(
  page: Page,
  definition: LocatorDefinition,
  values: Record<string, string> = {},
): Locator {
  const fill = (text: string) =>
    text.replace(/\{(\w+)\}/g, (_match, key: string) => {
      if (values[key] === undefined) {
        throw new Error(`Locator "${text}" needs a value for "${key}".`);
      }
      return values[key];
    });

  if ('css' in definition) return page.locator(fill(definition.css));
  return page.getByRole(definition.role as Role, { name: fill(definition.name), exact: true });
}
