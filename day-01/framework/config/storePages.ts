/** The pages that steps can open by name, and the address path of each one. */
export const storePagePaths = {
  home: /^\/(index\.html)?$/,
  product: /^\/prod\.html$/,
  cart: /^\/cart\.html$/,
} as const;

export type StorePageName = keyof typeof storePagePaths;
