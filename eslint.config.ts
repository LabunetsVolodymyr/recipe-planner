import type { Linter } from 'eslint' // ←
import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

const layers = ['app', 'pages', 'widgets', 'features', 'entities', 'shared']

const fsdRules = layers.map((layer, i): Linter.Config => {
  const upper = layers.slice(0, i)
  const patterns = [
    { group: ['@/*/*/**'], message: 'Імпортуй слайс лише через його публічний API (index.ts)' },
  ]
  if (upper.length) {
    patterns.push({
      group: upper.flatMap((l) => [`@/${l}`, `@/${l}/**`]),
      message: `Шар "${layer}" не може імпортувати з вищих шарів`,
    })
  }
  if (layer !== 'app' && layer !== 'shared') {
    patterns.push({
      group: [`@/${layer}/*`],
      message:
        'Слайси одного шару не імпортують один одного; всередині слайсу використовуй відносні шляхи',
    })
  }
  return {
    name: `fsd/${layer}`,
    files: [`src/${layer}/**`],
    rules: { 'no-restricted-imports': ['error', { patterns }] },
  }
})

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,ts,mts,tsx}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  {
    name: 'app/lab-rules',
    rules: {
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/block-lang': ['error', { script: { lang: 'ts' } }],
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/define-emits-declaration': ['error', 'type-based'],
    },
  },

  ...fsdRules,

  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  skipFormatting,
)
