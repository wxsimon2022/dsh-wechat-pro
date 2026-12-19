# dsh-wechat-pro

DeepSeek Harness 服务端插件。入口为 `src/index.ts`，DSH 通过 `cordis.patch.yml` 加载插件。
示例工具 `wechat_status` 返回 `connected: false`，尚未接入微信登录和消息接口。

## 本地开发

使用 Node.js 24，在项目目录执行以下命令。

```sh
npm install
npm test
npm pack
```

测试会先编译 TypeScript，再通过模拟的工具注册表调用示例工具。
要在 DSH 中试用，执行 `dsh plugin add "$PWD/dsh-wechat-pro-0.0.3.tgz"`，重启 DSH 后调用 `wechat_status`。

## 插件配置

直接编辑根目录的 `cordis.patch.yml`，并随源码保存。构建只编译 TypeScript，打包时原样包含此文件。

## 目录与扩展

| 路径 | 职责 |
| --- | --- |
| `src/index.ts` | Cordis 插件入口，声明名称和依赖，调用工具注册函数 |
| `src/tools/index.ts` | 集中注册 DSH 工具 |
| `src/tools/status.ts` | 定义工具参数、输出结构和展示文案 |
| `src/wechat/status.ts` | 微信连接状态及类型，不依赖 DSH |
| `tests/*.test.js` | 通过公开入口测试编译后的插件 |
| `assets/` | 插件静态资源 |
| `patches/` | 留存待手动应用的补丁，构建时不会自动应用 |
| `lib/` | TypeScript 编译产物 |
| `releases/` | 本地归档的已发布安装包，开发时的 npm pack 默认输出到根目录 |

例如，新增消息发送工具时，先在 `src/wechat/messages.ts` 实现发送逻辑，再在
`src/tools/send-message.ts` 定义工具并调用发送逻辑，最后在 `src/tools/index.ts`
注册，在 `tests/send-message.test.js` 覆盖成功和失败场景。源码中的相对导入使用
`.js` 后缀，以适配 NodeNext。
