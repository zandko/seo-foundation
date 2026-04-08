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

interface ProviderRuntimeConfig {
  models: readonly LanguageModel[]
  defaultModel: LanguageModel
  apiKeyEnv: string
  baseUrlEnv: string
  defaultBaseUrl: string
}

export const AI_PROVIDER_CONFIG: Readonly<Record<LLMProvider, ProviderRuntimeConfig>> = {
  [LLMProvider.OpenAI]: {
    models: Object.values(LanguageModels[LLMProvider.OpenAI]),
    defaultModel: LanguageModels[LLMProvider.OpenAI].GPT_4_O,
    apiKeyEnv: 'OPENAI_API_KEY',
    baseUrlEnv: 'OPENAI_API_URL',
    defaultBaseUrl: 'https://api.openai.com/v1',
  },
  [LLMProvider.Qwen]: {
    models: Object.values(LanguageModels[LLMProvider.Qwen]),
    defaultModel: LanguageModels[LLMProvider.Qwen].PLUS,
    apiKeyEnv: 'QWEN_API_KEY',
    baseUrlEnv: 'QWEN_API_URL',
    defaultBaseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  },
}

export const DEFAULT_AI_PROVIDER = LLMProvider.Qwen
export const DEFAULT_AI_MODEL: LanguageModel = AI_PROVIDER_CONFIG[DEFAULT_AI_PROVIDER].defaultModel

export const AI_EXECUTION_GUIDE_COMMAND =
  `node ../skills/seo-audit/scripts/audit.cjs --urls <urls.txt> --ai-remediation --ai-model ${DEFAULT_AI_PROVIDER}:${DEFAULT_AI_MODEL}`
