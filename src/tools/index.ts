import type { Context } from '@deepseek-ai/cordis'
import { createStatusTool } from './status.js'

export function registerTools(ctx: Context): void {
  ctx.tools.register(createStatusTool())
}
