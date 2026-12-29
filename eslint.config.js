import config from "@activescott/eslint-config"

// Global ignores - must be in a separate config object with ONLY the ignores property
const globalIgnores = {
  ignores: [
    "**/node_modules/**",
    "**/dist/**",
    "**/lib/**",
    "**/coverage/**",
    "**/test-data/**",
    ".vscode/**",
  ],
}

// @activescott/eslint-config v4 turns on eslint-plugin-unicorn's recommended preset and
// typescript-eslint's strict and stylistic presets, which v2 did not use. This repository's
// source predates those rules, so they are off here to keep this a tooling-only change.
// Adopting them means renaming identifiers and files and rewriting comments across src/.
const overrides = {
  rules: {
    "unicorn/name-replacements": "off",
    "unicorn/catch-error-name": "off",
    "unicorn/no-negated-condition": "off",
    "unicorn/prefer-top-level-await": "off",
    "unicorn/throw-new-error": "off",
    "unicorn/new-for-builtins": "off",
    "unicorn/single-line-block-comment-style": "off",
    "unicorn/no-asterisk-prefix-in-documentation-comments": "off",
    "unicorn/prefer-node-protocol": "off",
    "unicorn/import-style": "off",
    "unicorn/no-immediate-mutation": "off",
    "unicorn/prefer-optional-catch-binding": "off",
    "unicorn/consistent-class-member-order": "off",
    "unicorn/prefer-string-replace-all": "off",
    "unicorn/prefer-string-slice": "off",
    "unicorn/numeric-separators-style": "off",
    "unicorn/no-useless-else": "off",
    "@typescript-eslint/consistent-type-definitions": "off",
    "@typescript-eslint/no-dynamic-delete": "off",
    "@typescript-eslint/no-inferrable-types": "off",
    // v8 also reports unused catch bindings, which the v2 rules never checked. src/octo.ts has one.
    "@typescript-eslint/no-unused-vars": ["error", { caughtErrors: "none" }],
  },
}

export default [globalIgnores, ...config, overrides]
