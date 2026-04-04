import { z } from 'zod'

const nonEmpty = z.string().trim().min(1)

export const aiFixSchema = z.object({
  ruleId: nonEmpty,
  summary: nonEmpty,
  fileHints: z.array(nonEmpty).default([]),
  patch: nonEmpty,
  acceptance: z.array(nonEmpty).default([]),
})

export const aiRemediationSchema = z.object({
  fixes: z.array(aiFixSchema),
})

export type AiRemediationSchema = z.infer<typeof aiRemediationSchema>
