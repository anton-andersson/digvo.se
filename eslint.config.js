// @ts-check
import js from '@eslint/js';
import eslintReact from '@eslint-react/eslint-plugin';
import astro from 'eslint-plugin-astro';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import importX from 'eslint-plugin-import-x';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const features = ['home', 'news', 'projects', 'about', 'contact', 'styleguide'];

export default defineConfig(
  globalIgnores(['dist/', '.astro/', 'node_modules/']),
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { 'import-x': importX },
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver({ alwaysTryTypes: true })],
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      // Bulletproof-react style unidirectional architecture:
      //   shared (components, layouts, lib, i18n, config, types) -> features -> app -> pages
      'import-x/no-restricted-paths': [
        'error',
        {
          zones: [
            // Features must not import from each other; compose them in pages instead.
            ...features.map((feature) => ({
              target: `./src/features/${feature}`,
              from: './src/features',
              except: [`./${feature}`],
              message: 'Features must not import other features. Compose them in src/app.',
            })),
            // Features must not import from the app/routing layers.
            { target: './src/features', from: ['./src/app', './src/pages'] },
            // The app layer composes features but is never imported back by them.
            { target: './src/app', from: './src/pages' },
            // Shared modules must not depend on features or pages.
            {
              target: [
                './src/components',
                './src/layouts',
                './src/lib',
                './src/i18n',
                './src/config',
                './src/types',
              ],
              from: ['./src/features', './src/app', './src/pages'],
              message: 'Shared code must not import from features, app or pages.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    ...eslintReact.configs['recommended-typescript'],
  },
  {
    files: ['**/*.tsx'],
    ...reactHooks.configs.flat['recommended-latest'],
  },
);
