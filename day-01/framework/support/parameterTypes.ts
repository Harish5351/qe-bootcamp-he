import { defineParameterType } from '@cucumber/cucumber';
import { storePagePaths } from '../config/storePages';
import type { StorePageName } from '../config/storePages';

/** {storePage} in a step matches the name of any page in config/storePages.ts. */
defineParameterType({
  name: 'storePage',
  regexp: new RegExp(Object.keys(storePagePaths).join('|')),
  transformer: (name: string) => name as StorePageName,
});
