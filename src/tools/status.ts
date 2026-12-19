import { defineTool } from '@deepseek-ai/dsh-tools'
import { getStatus, type WechatStatus } from '../wechat/status.js'

export function createStatusTool() {
  return defineTool({
    name: 'wechat_status',
    description: '查询微信插件的加载和连接状态。',
    parameters: {},
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          connected: { type: 'boolean', required: true },
        },
      },
      render: (_args, value: WechatStatus) => [{
        type: 'text',
        text: value.connected ? '微信已连接' : '插件已加载，微信未连接',
      }],
    },
    async execute() {
      return getStatus()
    },
  })
}
