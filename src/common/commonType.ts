export const rechargeType: Record<number, string> = {
  0: '银联充值',
  1: '添加金额',
  2: '减少金额',
  3: '减少金额',
  4: 'USDT充值',
}

export const rechargeStatusType: Record<number, string> = {
  1: '充值成功',
  2: '充值失败',
  3: '等待付款',
}

export const withdrawStatusType: Record<number, string> = {
  1: '赎回成功',
  2: '赎回失败',
  3: '申请中',
}

export const billStatusType: Record<number, string> = {
  1: '认购',
  2: '存入',
  3: '匹配成功',
  4: '赎回',
  5: '赎回退回',
  6: '调整添加余额',
  7: '礼金赠送',
  8: '调整减少余额',
  9: '定期转入15天',
  10: '定期转出',
  11: '定期转入30天',
  12: '数字钱包',
}

export const terminalStatusType: Record<number, string> = {
  1: '冻结中',
  2: '已完成',
  3: '已赎回',
}

export const roomType: Record<number, string> = {
  5: '普通仓',
  4: '贵宾仓',
  3: 'VIP仓',
  2: '钻石仓',
}

export const tradeStatusType: Record<number, string> = {
  1: '匹配成功',
  2: '匹配失败',
  3: '匹配中',
}
