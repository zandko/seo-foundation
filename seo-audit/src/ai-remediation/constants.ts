export const DEFAULT_AI_MODEL = 'openai:gpt-4.1-mini'

export const AI_EXECUTION_GUIDE_COMMAND =
  `node ./dist/audit.js --urls <urls.txt> --ai-remediation --ai-model ${DEFAULT_AI_MODEL}`
