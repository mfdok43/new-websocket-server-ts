import globals from 'globals'
import tseslint from 'typescript-eslint'

import prettierConfig from 'eslint-config-prettier'
import prettierPlugin from 'eslint-plugin-prettier'

import { defineConfig } from 'eslint/config'

export default defineConfig([
  { ignores: ['dist/**', 'node_modules/**', 'build/**'] },
  {
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json' // тут ESLint читає compilerOptions з tsconfig.json
      }
    }
  },
  { files: ['**/*.{js,mjs,cjs,ts,mts,cts}'] },
  { languageOptions: { globals: globals.node } },
  tseslint.configs.recommended,
  prettierConfig,
  {
    plugins: {
      prettier: prettierPlugin,
      '@typescript-eslint': tseslint.plugin
    },
    rules: {
      'prettier/prettier': 'error',
      '@typescript-eslint/no-unused-vars': 'warn'
    }
  }
])
