/**
 * Real reader reflections only.
 * Add an entry here only with the reader's permission. Never invent names, quotes or ratings.
 *
 * Example:
 * { quote: "…", name: "First name", location: "City" }
 */
export type Reflection = { quote: string; name: string; location?: string };

export const reflections: Reflection[] = [];
