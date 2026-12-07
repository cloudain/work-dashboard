import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  ignorePatterns: [...(cloudflare.ignorePatterns ?? []), 'dist/**', 'supabase/functions/**'],
  rules: {
    // --- Migration backlog: high-signal safety rules (re-enable & fix incrementally) ---
    'typescript/no-misused-promises': 'off', // 2 non-JSX (src/components/ManagerExportModal.tsx) + 34 JSX handlers
    'typescript/no-unsafe-member-access': 'off', // 43
    'typescript/no-unsafe-type-assertion': 'off', // 15

    // --- Migration backlog: code quality & style rules (optional / re-enable incrementally) ---
    curly: 'off', // 168
    'import/consistent-type-specifier-style': 'off', // 16
    'import/no-namespace': 'off', // 2
    'quality/no-array-filter-map': 'off', // 1
    'quality/no-known-value-widening': 'off', // 5
    'typescript/array-type': 'off', // 127 (existing codebase uses T[] instead of Array<T>)
    'unicorn/catch-error-name': 'off', // 4
    'unicorn/consistent-function-scoping': 'off', // 3
    'unicorn/numeric-separators-style': 'off', // 8
    'unicorn/prefer-at': 'off', // 1
    'unicorn/prefer-single-call': 'off', // 6
    'unicorn/prefer-string-raw': 'off', // 4
    'unicorn/prefer-string-replace-all': 'off', // 9
  },
  overrides: [
    {
      files: ['**/*.tsx'],
      rules: {
        // React JSX event handlers often wrap async callbacks; keep attributes allowed once no-misused-promises is re-enabled.
        'typescript/no-misused-promises': ['off', { checksVoidReturn: { attributes: false } }],
      },
    },
  ],
});
