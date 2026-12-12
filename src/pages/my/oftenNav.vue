<script setup lang="ts">
const router = useRouter()

const navList = [
  { name: '登錄密碼', path: '/my/userCenter/loginPassword', icon: 'i-carbon:password' },
  { name: '支付密碼', path: '/my/userCenter/tradePassword', icon: 'i-carbon:locked' },
  { name: '錢包管理', path: '/my/userCenter/payCard', icon: 'i-carbon:wallet' },
  { name: '交易詳情', path: '/my/tradeRecord', icon: 'i-carbon:chart-bar' },
  { name: '入金記錄', path: '/my/rechargeRecord', icon: 'i-carbon:download' },
  { name: '帳單記錄', path: '/my/ledgerRecord', icon: 'i-carbon:document' },
  { name: '定期詳情', path: '/my/terminalRecord', icon: 'i-carbon:time' },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <section class="sp-often">
    <p class="sp-often__kicker">
      服務
    </p>
    <h2 class="sp-often__title">
      常用功能
    </h2>
    <button
      v-for="(item, index) in navList"
      :key="item.path"
      type="button"
      class="sp-often__row"
      @click="toPage(item.path)"
    >
      <span class="sp-often__no">{{ String(index + 1).padStart(2, '0') }}</span>
      <span class="sp-often__icon" :class="item.icon"></span>
      <span class="sp-often__name">{{ item.name }}</span>
      <i>›</i>
    </button>
  </section>
</template>

<style scoped lang="scss">
.sp-often {
  padding-bottom: 8px;
  border-top: 1px solid #E6E8EB;

  &__kicker {
    margin: 0;
    padding: 16px 16px 0;
    color: #8A8F98;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.4px;
  }

  &__title {
    margin: 4px 0 8px;
    padding: 0 16px;
    color: #1C1C1C;
    font-size: 17px;
    font-weight: 700;
  }

  &__row {
    display: grid;
    grid-template-columns: auto auto 1fr auto;
    gap: 10px;
    align-items: center;
    width: 100%;
    padding: 14px 16px;
    text-align: left;
    background: #fff;
    border: none;
    border-top: 1px solid #EEEFF1;
    cursor: pointer;

    &:active {
      background: #F3F4F6;
    }
  }

  &__no {
    min-width: 22px;
    color: #D0121A;
    font-size: 11px;
    font-weight: 700;
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    font-size: 18px;
    color: #D0121A;
    background: #FCE8E9;
    border-radius: 4px;
  }

  &__name {
    color: #1C1C1C;
    font-size: 15px;
    font-weight: 600;
  }

  &__row i {
    color: #D0121A;
    font-size: 22px;
    font-style: normal;
  }
}
</style>
