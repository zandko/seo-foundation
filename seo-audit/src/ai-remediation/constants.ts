export enum LLMProvider {
  OpenAI = 'openai',
  Qwen = 'qwen',
}

export const LanguageModels = {
  [LLMProvider.OpenAI]: {
    GPT_4_O: 'gpt-4o',
    GPT_4_O_MINI: 'gpt-4o-mini',
  },
  [LLMProvider.Qwen]: {
    TURBO: 'qwen-turbo',
    PLUS: 'qwen-plus',
    MAX: 'qwen-max',
  },
} as const

export const DEFAULT_AI_PROVIDER = LLMProvider.OpenAI
export const DEFAULT_AI_MODEL = LanguageModels[LLMProvider.OpenAI].GPT_4_O_MINI

export const AI_EXECUTION_GUIDE_COMMAND =
  `node ./dist/audit.js --urls <urls.txt> --ai-remediation --ai-model ${DEFAULT_AI_MODEL}`
