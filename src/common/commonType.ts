export const rechargeType: Record<number, string> = {
  0: 'クレジットカード充電', // 银联充值
  1: '金額を追加', // 添加金额
  2: '金額を減少', // 减少金额
  3: '金額を減少', // 减少金额
  4: 'USDT充電', // USDT充值
};

export const rechargeStatusType: Record<number, string> = {
  1: '充電成功', // 充值成功
  2: '充電失敗', // 充值失败
  3: '支払い待ち', // 等待付款
};

export const withdrawStatusType: Record<number, string> = {
  1: '償還成功', // 赎回成功
  2: '償還失敗', // 赎回失败
  3: '申請中', // 申请中
};

export const billStatusType: Record<number, string> = {
  1: '購読', // 认购
  2: '入金', // 存入
  3: 'マッチ成功', // 匹配成功
  4: '償還', // 赎回
  5: '償還返金', // 赎回退回
  6: '残高追加調整', // 调整添加余额
  7: 'ギフト贈呈', // 礼金赠送
  8: '残高減少調整', // 调整减少余额
  9: '定期預金転入（15日）', // 定期转入15天
  10: '定期預金転出', // 定期转出
  11: '定期預金転入（30日）', // 定期转入30天
  12: 'デジタルウォレット', // 数字钱包
};

export const terminalStatusType: Record<number, string> = {
  1: '凍結中', // 冻结中
  2: '完了', // 已完成
  3: '償還済み', // 已赎回
};

export const roomType: Record<number, string> = {
  5: '一般倉庫', // 普通仓
  4: 'VIP倉庫', // 贵宾仓
  3: 'VIP倉庫', // VIP仓
  2: 'ダイヤモンド倉庫', // 钻石仓
};

export const tradeStatusType: Record<number, string> = {
  1: 'マッチ成功', // 匹配成功
  2: 'マッチ失敗', // 匹配失败
  3: 'マッチング中', // 匹配中
};
