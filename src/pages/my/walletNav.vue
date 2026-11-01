<script setup lang="ts">
const router = useRouter()

const primary = [
  {
    name: '存入資金',
    desc: '快速到賬',
    path: '/my/deposit',
    icon: 'i-carbon:download',
    tone: 'gold',
  },
  {
    name: '提取資金',
    desc: '安全出金',
    path: '/my/withdraw',
    icon: 'i-carbon:upload',
    tone: 'navy',
  },
]

const secondary = [
  {
    name: '交易詳情',
    path: '/my/tradeRecord',
    icon: 'i-carbon:chart-bar',
  },
  {
    name: '資金賬單',
    path: '/my/ledgerRecord',
    icon: 'i-carbon:wallet',
  },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="wallet-panel">
    <div class="wallet-panel__primary">
      <button
        v-for="item in primary"
        :key="item.path"
        type="button"
        class="wallet-card"
        :class="`wallet-card--${item.tone}`"
        @click="toPage(item.path)"
      >
        <div :class="item.icon" class="wallet-card__icon"></div>
        <div class="wallet-card__text">
          <strong>{{ item.name }}</strong>
          <span>{{ item.desc }}</span>
        </div>
      </button>
    </div>
    <div class="wallet-panel__secondary">
      <button
        v-for="item in secondary"
        :key="item.path"
        type="button"
        class="wallet-link"
        @click="toPage(item.path)"
      >
        <div :class="item.icon" class="wallet-link__icon"></div>
        <span>{{ item.name }}</span>
        <div i-carbon:chevron-right class="wallet-link__arrow"></div>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wallet-panel {
  margin: 0 16px;
  padding: 14px 14px 8px;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 10px 24px rgba(0, 48, 135, 0.08);
}

.wallet-panel__primary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.wallet-card {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 76px;
  padding: 12px;
  border: none;
  border-radius: 14px;
  text-align: left;
  cursor: pointer;

  &:active {
    opacity: 0.88;
  }

  &--gold {
    color: #003087;
    background: linear-gradient(145deg, #FFE58A 0%, #FFC20E 100%);
  }

  &--navy {
    color: #fff;
    background: linear-gradient(145deg, #0047AB 0%, #003087 100%);
  }

  &__icon {
    flex-shrink: 0;
    font-size: 22px;
  }

  &__text {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 2px;

    strong {
      font-size: 15px;
      font-weight: 700;
      line-height: 1.2;
    }

    span {
      font-size: 11px;
      opacity: 0.78;
    }
  }
}

.wallet-panel__secondary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 10px;
}

.wallet-link {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 10px;
  color: #003087;
  background: #F6F8FC;
  border: none;
  border-radius: 12px;
  cursor: pointer;

  &:active {
    opacity: 0.85;
  }

  span {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    font-weight: 600;
    text-align: left;
  }

  &__icon {
    font-size: 16px;
  }

  &__arrow {
    font-size: 14px;
    color: #99A8C2;
  }
}
</style>
