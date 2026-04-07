import type { ChatOpenAIFields } from '@langchain/openai'
import { getEnvironmentVariable } from '@langchain/core/utils/env'

import { ChatOpenAI } from '@langchain/openai'

import { LanguageModels, LLMProvider } from './constants'

/**
 * Type definitions for configuration fields based on the model provider.
 */
interface ProviderConfigMap {
  [LLMProvider.OpenAI]: ChatOpenAIFields
  [LLMProvider.Qwen]: ChatOpenAIFields
  // Add other providers with their specific configurations as needed.
}

/**
 * Generic type to represent any provider configuration.
 */
type ModelsParams<T extends LLMProvider> = T extends keyof ProviderConfigMap ? ProviderConfigMap[T] : never

/**
 * Type to define the return types for the `initModels` function.
 */
interface ModelInstancesMap {
  [LLMProvider.OpenAI]: ChatOpenAI
  [LLMProvider.Qwen]: ChatOpenAI
  // Add other provider return types here.
}

type ModelReturnType<T extends LLMProvider> = T extends keyof ModelInstancesMap ? ModelInstancesMap[T] : never

/**
 * Initializes an Model instance based on the specified provider.
 *
 * @param provider - The model service provider.
 * @param fields - The configuration fields required by the provider.
 * @returns An instance of the corresponding model service.
 */
export function initModels<T extends LLMProvider = LLMProvider.OpenAI>(
  fields?: ModelsParams<T>,
  provider: T = LLMProvider.OpenAI as T,
): ModelReturnType<T> {
  switch (provider) {
    case LLMProvider.OpenAI:
      return new ChatOpenAI({
        model: LanguageModels[LLMProvider.OpenAI].GPT_4_O,
        apiKey: getEnvironmentVariable('OPENAI_API_KEY'),
        temperature: 0,
        configuration: {
          baseURL: getEnvironmentVariable('OPENAI_API_URL') || 'https://api.openai.com/v1',
        },
        ...(fields as ProviderConfigMap[LLMProvider.OpenAI]),
      }) as ModelReturnType<T>
    case LLMProvider.Qwen:
      return new ChatOpenAI({
        model: LanguageModels[LLMProvider.Qwen].PLUS,
        temperature: 0,
        apiKey: getEnvironmentVariable('QWEN_API_KEY'),
        configuration: {
          baseURL: getEnvironmentVariable('QWEN_API_URL') || 'https://dashscope.aliyuncs.com/compatible-mode/v1',
        },
        ...(fields as ProviderConfigMap[LLMProvider.Qwen]),
      }) as ModelReturnType<T>
    // Add more cases here for additional providers
    default:
      throw new Error(`Unsupported provider: ${provider}`)
  }
}
