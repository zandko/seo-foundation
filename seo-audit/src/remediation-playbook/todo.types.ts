import type { NormalizedTodoInput } from './types'

export type TodoLineBuilder = (input: NormalizedTodoInput) => string
