import { z } from 'zod'

/**
 * Strict schema for AI remediation responses.
 * Guarantees that the output matches our UI requirements.
 */
export const aiFixSchema = z.object({
  ruleId: z.string().describe('The ID of the rule being fixed'),
  summary: z.string().describe('A brief explanation of the fix based on page content'),
  fileHints: z.array(z.string()).describe('Suggested logical areas to investigate'),
  patch: z.string().describe('An illustrative code snippet or configuration block'),
  acceptance: z.array(z.string()).describe('Checklist to verify the fix')
})

export const aiRemediationSchema = z.object({
  fixes: z.array(aiFixSchema)
})

export type AiFixResponse = z.infer<typeof aiFixSchema>
