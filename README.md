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
要在 DSH 中试用，执行 `dsh plugin add "$PWD/dsh-wechat-pro-0.0.2.tgz"`，重启 DSH 后调用 `wechat_status`。

## 插件配置

直接编辑根目录的 `cordis.patch.yml`，并随源码保存。构建只编译 TypeScript，打包时原样包含此文件。
