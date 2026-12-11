import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import importPlugin from 'eslint-plugin-import'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist', 'coverage']),
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    
  }, {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      'import': importPlugin,
    },
    rules: {
      "indent": ["error", 2],
      'semi': ['error', 'never'],
      'import/order': ['error', {
        'groups': [
          'builtin',    // Встроенные модули (path, fs и т.д.)
          'external',   // Внешние зависимости (react, lodash и т.д.)
          'internal',   // Внутренние модули (алиасы и т.д.)
          ['parent', 'sibling'], // Родительские и соседние директории
          'index',      // index файлы
          'object',     // Object imports
          'type'        // Type imports
        ],
        'pathGroups': [
          {
            pattern: 'react',
            group: 'external',
            position: 'before'
          },
          {
            pattern: '@/**',
            group: 'internal'
          }
        ],
        'pathGroupsExcludedImportTypes': ['react'],
        'newlines-between': 'always',
        'alphabetize': {
          order: 'asc',
          caseInsensitive: true
        }
      }],      
      // Запрет лишних переносов
      'no-multiple-empty-lines': ['error', {
        max: 1,        // максимум 1 пустая строка подряд
        maxEOF: 0,     // не допускать пустых строк в конце файла
        maxBOF: 0      // не допускать пустых строк в начале файла
      }],
      'padded-blocks': ['error', 'never'], // запрет пустых строк в начале/конце блоков
      'lines-between-class-members': ['error', 'always', {
        exceptAfterSingleLine: true // разрешить без пустой строки после однострочных членов класса
      }],
      'padding-line-between-statements': [
        'error',

        { blankLine: 'always', prev: '*', next: 'return' },

        { blankLine: 'always', prev: '*', next: ['block', 'block-like'] },

        { blankLine: 'always', prev: ['const', 'let', 'var'], next: '*' },
        { blankLine: 'any', prev: ['const', 'let', 'var'], next: ['const', 'let', 'var'] },

        { blankLine: 'always', prev: 'import', next: '*' },
        { blankLine: 'any', prev: 'import', next: 'import' },

        { blankLine: 'always', prev: 'export', next: '*' },
        { blankLine: 'any', prev: 'export', next: 'export' },

        { blankLine: 'always', prev: 'function', next: 'function' },

        { blankLine: 'always', prev: 'class', next: 'class' }
      ],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
])