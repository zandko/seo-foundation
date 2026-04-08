import { z } from 'zod'
import { AI_PROVIDER_CONFIG, DEFAULT_AI_MODEL, DEFAULT_AI_PROVIDER, type LanguageModel, LLMProvider } from './constants'

export interface SelectedAiModel {
  provider: LLMProvider
  model: LanguageModel
}

const providerSchema = z.nativeEnum(LLMProvider)

function ensureModelBelongsToProvider(provider: LLMProvider, model: string): LanguageModel {
  if (!AI_PROVIDER_CONFIG[provider].models.includes(model as LanguageModel)) {
    throw new Error(
      `[audit] invalid --ai-model: model "${model}" is not supported by provider "${provider}"`,
    )
  }
  return model as LanguageModel
}

function inferProviderByModel(model: string): SelectedAiModel {
  const matchedProviders = Object.entries(AI_PROVIDER_CONFIG)
    .filter(([, config]) => config.models.includes(model as LanguageModel))
    .map(([provider]) => provider as LLMProvider)

  if (matchedProviders.length === 0) {
    throw new Error(`[audit] invalid --ai-model: unknown model "${model}"`)
  }
  if (matchedProviders.length > 1) {
    throw new Error(`[audit] invalid --ai-model: ambiguous model "${model}", please specify provider:model`)
  }

  return {
    provider: matchedProviders[0],
    model: model as LanguageModel,
  }
}

export function parseAiModelSpecifier(input: string): SelectedAiModel {
  const raw = input.trim()
  if (!raw)
    return { provider: DEFAULT_AI_PROVIDER, model: DEFAULT_AI_MODEL }

  const parts = raw.split(':')
  if (parts.length === 1)
    return inferProviderByModel(parts[0])
  if (parts.length !== 2)
    throw new Error(`[audit] invalid --ai-model format: "${input}"`)

  const provider = providerSchema.parse(parts[0].trim().toLowerCase())
  const model = ensureModelBelongsToProvider(provider, parts[1].trim())
  return { provider, model }
}
