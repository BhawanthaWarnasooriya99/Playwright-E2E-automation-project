import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  { ignores: ['node_modules/', 'playwright-report/', 'test-results/', 'blob-report/', '.playwright-mcp/'] },

  // All TypeScript files
  {
    files: ['**/*.ts'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error', // missing await
      'no-empty-pattern': 'off', // Playwright fixtures need {}
    },
  },

  // Page objects and fixtures
  {
    files: ['src/**/*.ts'],
    plugins: { playwright },
    rules: {
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-networkidle': 'error',
    },
  },

  // Specs
  {
    files: ['tests/**/*.spec.ts'],
    extends: [playwright.configs['flat/recommended']],
    rules: {
      'playwright/no-wait-for-timeout': 'error',
      // Count your verify...() methods as checks
      'playwright/expect-expect': ['warn', { assertFunctionPatterns: ['^verify'] }],
      'no-restricted-imports': ['error', {
        paths: [{ name: '@playwright/test', message: 'Import from src/fixtures/baseTest instead.' }],
      }],
      'no-restricted-syntax': ['error', {
        selector: 'NewExpression[callee.name=/Page$/]',
        message: 'Use the page object fixture instead.',
      }],
    },
  },
);