# Translation workflow

Website copy: `src/content/i18n/hi.ts` (Hindi, Devanagari) and `ur.ts` (Urdu, Nastaliq, RTL).

These were written as natural, conversational prose rather than word-for-word translation, but they have
**not** been reviewed by a native editor. Before launch:

1. Give `en.ts` and the target file to a native Hindi / Urdu editor.
2. Ask for natural marketing copy, not literal translation. Keep: the English title THE LIFE LEFT BEHIND,
   "PKR 999", wallet names, and "WhatsApp" in Latin script.
3. Keep keys and array lengths identical — TypeScript will fail the build if a key is missing.
4. Check on a phone: Urdu line breaks and Nastaliq height; Hindi conjuncts.

The **ebook** editions in Hindi and Urdu need literary translators and a proofreader; the manuscript in
`private/manuscript/` is English only.
