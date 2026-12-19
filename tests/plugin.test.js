import assert from 'node:assert/strict'
import test from 'node:test'
import { apply } from 'dsh-wechat-pro'

test('注册微信状态工具并报告未连接', async () => {
  const tools = []
  apply({ tools: { register: tool => tools.push(tool) } })
  assert.equal(tools.length, 1)
  assert.equal(tools[0].name, 'wechat_status')
  assert.deepEqual(await tools[0].execute({}, {}), { connected: false })
})
