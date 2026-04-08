import { z } from 'zod'

/**
 * Strict schema for AI remediation responses.
 * Guarantees that the output matches our UI requirements.
 */
export const aiFixSchema = z.object({
  ruleId: z.string().describe('The ID of the rule being fixed'),
  summary: z.string().describe('A brief explanation of the diagnostic based on page content'),
  patch: z.string().describe('The illustrative code snippet or configuration block for the fix'),
})

export const aiRemediationSchema = z.object({
  fixes: z.array(aiFixSchema)
})

export type AiFixResponse = z.infer<typeof aiFixSchema>
