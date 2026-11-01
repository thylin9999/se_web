<script setup lang="ts">
const router = useRouter()
const navList = [
  {
    name: '登錄密碼',
    desc: '帳戶安全',
    path: '/my/userCenter/loginPassword',
    icon: 'i-carbon:password',
  },
  {
    name: '支付密碼',
    desc: '資金保護',
    path: '/my/userCenter/tradePassword',
    icon: 'i-carbon:locked',
  },
  {
    name: '錢包',
    desc: '收款方式',
    path: '/my/userCenter/payCard',
    icon: 'i-carbon:wallet',
  },
  {
    name: '交易詳情',
    desc: '訂單查詢',
    path: '/my/tradeRecord',
    icon: 'i-carbon:chart-bar',
  },
  {
    name: '入金記錄',
    desc: '資金流水',
    path: '/my/rechargeRecord',
    icon: 'i-carbon:document',
  },
  {
    name: '帳單記錄',
    desc: '帳戶明細',
    path: '/my/ledgerRecord',
    icon: 'i-carbon:receipt',
  },
  {
    name: '定期詳情',
    desc: '穩健增值',
    path: '/my/terminalRecord',
    icon: 'i-carbon:time',
  },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="often-panel">
    <div class="often-panel__head">
      <p>Account</p>
      <h2>帳戶服務</h2>
    </div>

    <div class="often-grid">
      <button
        v-for="item in navList"
        :key="item.path"
        type="button"
        class="often-item"
        @click="toPage(item.path)"
      >
        <div class="often-item__icon">
          <div :class="item.icon"></div>
        </div>
        <strong>{{ item.name }}</strong>
        <span>{{ item.desc }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.often-panel {
  margin: 12px 16px 0;
}

.often-panel__head {
  margin: 0 2px 12px;

  p {
    margin: 0;
    color: #E0A800;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.2px;
    text-transform: uppercase;
  }

  h2 {
    margin: 4px 0 0;
    color: #003087;
    font-size: 18px;
    font-weight: 700;
  }
}

.often-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.often-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 4px 10px;
  background: #fff;
  border: none;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0, 48, 135, 0.05);
  cursor: pointer;

  &:active {
    opacity: 0.86;
  }

  strong {
    margin-top: 8px;
    color: #003087;
    font-size: 12px;
    font-weight: 700;
    line-height: 1.2;
  }

  span {
    margin-top: 3px;
    color: #8A94A6;
    font-size: 10px;
    line-height: 1.2;
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: #003087;
    background: #EEF3FB;
    border-radius: 12px;

    div {
      font-size: 18px;
    }
  }
}
</style>
