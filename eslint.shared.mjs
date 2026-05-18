import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';
import globals from 'globals';
import sonarjs from 'eslint-plugin-sonarjs';
import tseslint from 'typescript-eslint';

const BOOL_PREFIXES = ['is', 'has', 'can', 'should', 'did', 'will'];

const BASE_IGNORES = ['dist/**', 'node_modules/**', 'coverage/**'];

const buildSharedRules = (packageDir) => ({
  '@typescript-eslint/consistent-type-imports': [
    'error',
    {
      prefer: 'type-imports',
      fixStyle: 'separate-type-imports',
    },
  ],
  '@typescript-eslint/naming-convention': [
    'error',
    {
      selector: 'variable',
      types: ['boolean'],
      format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
      prefix: BOOL_PREFIXES,
    },
    {
      selector: 'parameter',
      types: ['boolean'],
      format: ['camelCase'],
      prefix: BOOL_PREFIXES,
    },
    {
      selector: 'typeProperty',
      types: ['boolean'],
      format: ['camelCase'],
      prefix: BOOL_PREFIXES,
    },
  ],
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/no-floating-promises': 'error',
  '@typescript-eslint/no-misused-promises': [
    'error',
    {
      checksVoidReturn: false,
    },
  ],
  'curly': ['error', 'all'],
  'class-methods-use-this': 'off',
  'eqeqeq': ['error', 'always'],
  'import/extensions': [
    'error',
    'ignorePackages',
    {
      js: 'never',
      jsx: 'never',
      ts: 'never',
      tsx: 'never',
    },
  ],
  'import/no-extraneous-dependencies': [
    'error',
    {
      packageDir: [packageDir],
    },
  ],
  'import/prefer-default-export': 'off',
  'import/order': [
    'error',
    {
      groups: [
        ['builtin', 'external'],
        ['internal'],
        ['parent', 'sibling', 'index'],
        ['object', 'type'],
      ],
      'newlines-between': 'always',
      alphabetize: {
        order: 'asc',
        caseInsensitive: true,
      },
    },
  ],
  'no-void': ['error', { allowAsStatement: true }],
  'sonarjs/cognitive-complexity': ['error', 12],
  'sonarjs/no-all-duplicated-branches': 'error',
  'sonarjs/no-collapsible-if': 'error',
  'sonarjs/no-duplicate-string': ['error', { threshold: 5 }],
  'sonarjs/no-identical-expressions': 'error',
  'sonarjs/no-identical-functions': 'error',
  'sonarjs/no-inverted-boolean-check': 'error',
  'sonarjs/no-redundant-jump': 'error',
  'sonarjs/no-small-switch': 'error',
  'sonarjs/no-useless-catch': 'error',
  'sonarjs/prefer-immediate-return': 'error',
});

const createCompat = (baseDirectory) =>
  new FlatCompat({
    baseDirectory,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all,
  });

export const createBackendConfig = (tsconfigRootDir) => {
  const compat = createCompat(tsconfigRootDir);
  const typedRules = tseslint.configs.recommendedTypeChecked.map((config) => ({
    ...config,
    files: ['src/**/*.ts', 'test/**/*.ts'],
  }));

  return tseslint.config(
    {
      ignores: [...BASE_IGNORES, 'eslint.config.mjs'],
    },
    ...compat.extends('airbnb-base', 'prettier'),
    ...typedRules,
    {
      files: ['src/**/*.ts', 'test/**/*.ts'],
      plugins: {
        sonarjs,
      },
      languageOptions: {
        globals: {
          ...globals.node,
          ...globals.jest,
        },
        parserOptions: {
          project: ['./tsconfig.json', './tsconfig.build.json'],
          tsconfigRootDir,
        },
      },
      settings: {
        'import/resolver': {
          typescript: {
            project: ['./tsconfig.json', './tsconfig.build.json'],
          },
          node: {
            extensions: ['.js', '.ts'],
          },
        },
      },
      rules: buildSharedRules(tsconfigRootDir),
    },
  );
};

export const createFrontendConfig = (tsconfigRootDir) => {
  const compat = createCompat(tsconfigRootDir);
  const typedRules = tseslint.configs.recommendedTypeChecked.map((config) => ({
    ...config,
    files: ['src/**/*.{ts,tsx}'],
  }));

  return tseslint.config(
    {
      ignores: [...BASE_IGNORES, 'eslint.config.js', 'vite.config.ts'],
    },
    ...compat.extends('airbnb', 'prettier'),
    ...typedRules,
    {
      files: ['src/**/*.{ts,tsx}'],
      plugins: {
        sonarjs,
      },
      languageOptions: {
        globals: {
          ...globals.browser,
          ...globals.es2024,
        },
        parserOptions: {
          project: ['./tsconfig.app.json', './tsconfig.node.json'],
          tsconfigRootDir,
          ecmaFeatures: {
            jsx: true,
          },
        },
      },
      settings: {
        react: {
          version: 'detect',
        },
        'import/resolver': {
          typescript: {
            project: ['./tsconfig.app.json', './tsconfig.node.json'],
          },
          node: {
            extensions: ['.js', '.jsx', '.ts', '.tsx'],
          },
        },
      },
      rules: {
        ...buildSharedRules(tsconfigRootDir),
        'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
        'react/react-in-jsx-scope': 'off',
        'react/require-default-props': 'off',
      },
    },
  );
};
