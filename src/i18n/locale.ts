// src/i18n/locale.ts

export type Locale = "id" | "en";

/**
 * Widens literal types from an `as const` Indonesian content object into the
 * structural type the English counterpart must satisfy: string literals
 * become `string`, tuples become readonly arrays, objects keep their shape.
 * This makes TypeScript enforce that both locales carry the same keys.
 */
export type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;
