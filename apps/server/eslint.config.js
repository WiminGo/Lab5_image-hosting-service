import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist', 'coverage']),
  {
    files: ['**/*.{js,ts}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.node,
    },
  }, {
    rules: {
      'indent': ['error', 2],
      'semi': ['error', 'never'],
      '@typescript-eslint/no-explicit-any': 'error',
      'no-var': 'error',
      'no-multiple-empty-lines': ['error', { max: 1 }],
    },
  },
])