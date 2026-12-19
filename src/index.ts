import type { Context } from '@deepseek-ai/cordis'
import { registerTools } from './tools/index.js'

export const name = 'dsh-wechat-pro'
export const inject = ['tools']

export function apply(ctx: Context): void {
  registerTools(ctx)
}
