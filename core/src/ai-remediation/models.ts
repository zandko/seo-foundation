import { getEnvironmentVariable } from '@langchain/core/utils/env'
import { ChatOpenAI, type ChatOpenAIFields } from '@langchain/openai'
import { AI_PROVIDER_CONFIG, LLMProvider } from './constants'

function configuredBaseUrl(provider: LLMProvider): string {
  const config = AI_PROVIDER_CONFIG[provider]
  const raw = (getEnvironmentVariable(config.baseUrlEnv) ?? '').trim()
  return raw === '' ? config.defaultBaseUrl : raw
}

export function initModels(
  fields: Partial<ChatOpenAIFields> = {},
  provider: LLMProvider = LLMProvider.Qwen,
): ChatOpenAI {
  const config = AI_PROVIDER_CONFIG[provider]
  return new ChatOpenAI({
    model: config.defaultModel,
    temperature: 0,
    apiKey: getEnvironmentVariable(config.apiKeyEnv),
    configuration: {
      baseURL: configuredBaseUrl(provider),
    },
    ...fields,
  })
}
