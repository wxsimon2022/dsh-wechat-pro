export interface WechatStatus {
  connected: boolean
}

export function getStatus(): WechatStatus {
  return { connected: false }
}
