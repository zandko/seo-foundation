import type { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { ChatPromptTemplate, SystemMessagePromptTemplate, HumanMessagePromptTemplate } from '@langchain/core/prompts'
import { StructuredOutputParser } from '@langchain/core/output_parsers'
import { aiRemediationSchema } from './schema'
import { AI_SYSTEM_PROMPT } from './prompt'
import type { RuleKnowledgePacket } from './context'

const parser = StructuredOutputParser.fromZodSchema(aiRemediationSchema)

export class AiRemediationAgent {
  private model: BaseChatModel

  constructor(model: BaseChatModel) {
    this.model = model
  }

  /**
   * Generates actionable fixes based on collected signals.
   */
  async generateFixes(contextPackets: RuleKnowledgePacket[]) {
    const prompt = ChatPromptTemplate.fromMessages([
      SystemMessagePromptTemplate.fromTemplate(AI_SYSTEM_PROMPT),
      HumanMessagePromptTemplate.fromTemplate(
        "Generate technical fixes for these SEO violations:\n{context}\n\n{format_instructions}"
      )
    ])

    const input = await prompt.formatMessages({
      context: JSON.stringify(contextPackets, null, 2),
      format_instructions: parser.getFormatInstructions()
    })

    const response = await this.model.invoke(input)
    const result = await parser.parse(response.content as string)

    console.log(result, 'result----------------------------------------')
    
    return result.fixes
  }
}
