<script setup lang="ts">
const router = useRouter()

const navList = [
  {
    name: '入金',
    path: '/my/deposit',
    icon: 'i-carbon:download',
  },
  {
    name: '出金',
    path: '/my/withdraw',
    icon: 'i-carbon:upload',
  },
  {
    name: '詳情',
    path: '/my/tradeRecord',
    icon: 'i-carbon:chart-bar',
  },
  {
    name: '帳單',
    path: '/my/ledgerRecord',
    icon: 'i-carbon:wallet',
  },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="quick-wallet-nav">
    <div
      v-for="(item, index) in navList"
      :key="index"
      class="quick-wallet-nav__item"
      @click="toPage(item.path)"
    >
      <div class="quick-wallet-nav__circle">
        <div class="quick-wallet-nav__inner">
          <div :class="item.icon" class="quick-wallet-nav__glyph"></div>
        </div>
      </div>
      <span class="quick-wallet-nav__label">{{ item.name }}</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.quick-wallet-nav {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0 8px;
  padding: 0 10px 8px;

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;

    &:active {
      opacity: 0.82;
    }
  }

  &__circle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    background: #fff;
    border-radius: 50%;
    box-shadow: 0 4px 12px rgba(255, 102, 0, 0.12);
  }

  &__inner {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: linear-gradient(145deg, #ff8533 0%, #ff6600 100%);
  }

  &__glyph {
    font-size: 20px;
    color: #fff;
  }

  &__label {
    margin-top: 4px;
    font-size: 12px;
    line-height: 1.2;
    color: #333;
  }
}
</style>
