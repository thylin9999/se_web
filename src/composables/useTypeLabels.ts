import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export function useTypeLabels() {
  const { t, locale } = useI18n()

  const rechargeType = computed<Record<number, string>>(() => {
    void locale.value
    return {
      0: t('type.unionpay'),
      1: t('type.addAmount'),
      2: t('type.subAmount'),
      3: t('type.addAmount'),
      4: t('type.usdt'),
      5: t('type.usdt'),
      6: t('type.hk'),
      7: t('type.metal'),
    }
  })

  const rechargeStatusType = computed<Record<number, string>>(() => {
    void locale.value
    return {
      1: t('type.rechargeOk'),
      2: t('type.rechargeFail'),
      3: t('type.waitPay'),
    }
  })

  const withdrawStatusType = computed<Record<number, string>>(() => {
    void locale.value
    return {
      1: t('type.withdrawOk'),
      2: t('type.withdrawFail'),
      3: t('type.applying'),
    }
  })

  const billStatusType = computed<Record<number, string>>(() => {
    void locale.value
    return {
      1: t('type.subscribe'),
      2: t('type.deposit'),
      3: t('type.matchOk'),
      4: t('type.withdraw'),
      5: t('type.withdrawBack'),
      6: t('type.adjustAdd'),
      7: t('type.gift'),
      8: t('type.adjustSub'),
      9: t('type.invest15'),
      10: t('type.investOut'),
      11: t('type.invest30'),
      12: t('type.crypto'),
      15: t('type.invest180'),
      16: t('type.invest365'),
    }
  })

  const terminalStatusType = computed<Record<number, string>>(() => {
    void locale.value
    return {
      1: t('type.frozen'),
      2: t('type.done'),
      3: t('type.redeemed'),
    }
  })

  const roomType = computed<Record<number, string>>(() => {
    void locale.value
    return {
      5: t('type.room5'),
      4: t('type.room4'),
      3: t('type.room3'),
      2: t('type.room2'),
    }
  })

  const tradeStatusType = computed<Record<number, string>>(() => {
    void locale.value
    return {
      1: t('type.matchOk'),
      2: t('type.matchFail'),
      3: t('type.matching'),
    }
  })

  return {
    rechargeType,
    rechargeStatusType,
    withdrawStatusType,
    billStatusType,
    terminalStatusType,
    roomType,
    tradeStatusType,
  }
}
