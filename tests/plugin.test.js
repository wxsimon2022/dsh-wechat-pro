import assert from 'node:assert/strict'
import test from 'node:test'
import { apply, inject, name } from 'dsh-wechat-pro'

function loadTools() {
  const tools = new Map()
  apply({ tools: {
    register(tool) {
      assert.ok(!tools.has(tool.name), `重复注册工具 ${tool.name}`)
      tools.set(tool.name, tool)
    },
  } })
  return tools
}

test('插件入口声明工具依赖并注册微信状态工具', () => {
  assert.equal(name, 'dsh-wechat-pro')
  assert.ok(inject.includes('tools'))
  assert.ok(loadTools().has('wechat_status'))
})

test('微信状态工具报告未连接并渲染状态文本', async () => {
  const tool = loadTools().get('wechat_status')
  const status = await tool.execute({}, {})
  assert.deepEqual(status, { connected: false })
  assert.deepEqual(tool.output.render({}, status), [
    { type: 'text', text: '插件已加载，微信未连接' },
  ])
})
