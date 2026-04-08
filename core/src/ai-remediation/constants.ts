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

type OpenAIModel = typeof LanguageModels[LLMProvider.OpenAI][keyof typeof LanguageModels[LLMProvider.OpenAI]]

type QwenModel = typeof LanguageModels[LLMProvider.Qwen][keyof typeof LanguageModels[LLMProvider.Qwen]]


export type LanguageModel = OpenAIModel | QwenModel

export const DEFAULT_AI_PROVIDER = LLMProvider.Qwen
export const DEFAULT_AI_MODEL: LanguageModel = LanguageModels[LLMProvider.Qwen].PLUS

export const AI_EXECUTION_GUIDE_COMMAND =
  `node ../skills/seo-audit/scripts/audit.cjs --urls <urls.txt> --ai-remediation --ai-model ${DEFAULT_AI_PROVIDER}:${DEFAULT_AI_MODEL}`
