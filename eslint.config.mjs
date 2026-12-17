import nextPlugin from '@next/eslint-plugin-next';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

const PRICING_FILES = [
  'src/components/pricing/**/*.{ts,tsx}',
  'src/lib/pricing.ts',
  'src/data/pricing-plans.data.ts',
  'src/data/content/pricing.data.ts',
  'src/types/pricing.types.ts',
  'src/app/planos/**/*.{ts,tsx}',
];

export default tseslint.config(
  {
    ignores: ['.next/**', 'node_modules/**', 'tests/**', 'scripts/**'],
  },
  ...tseslint.configs.recommended.map((cfg) => ({
    ...cfg,
    files: ['src/**/*.{ts,tsx}'],
  })),
  {
    ...jsxA11y.flatConfigs.recommended,
    files: ['src/**/*.{jsx,tsx}'],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: {
      '@next/next': nextPlugin,
      'react-hooks': reactHooks,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      '@typescript-eslint/no-explicit-any': 'error',
      complexity: ['error', { max: 15 }],
      'max-lines': ['error', { max: 100, skipBlankLines: true, skipComments: true }],
      'no-alert': 'error',
    },
  },
  {
    files: PRICING_FILES,
    rules: {
      'id-denylist': [
        'error',
        'data',
        'info',
        'item',
        'thing',
        'temp',
        'tmp',
        'doAction',
        'handleData',
        'processData',
        'manageData',
        'helper',
        'helpers',
        'utils',
      ],
      'id-length': ['error', { min: 2, exceptions: ['x', 'y', 'z', '_'] }],
    },
  },
);
