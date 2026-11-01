<script lang="ts" setup>
import walletIcon from '~/assets/images/icons/wallet/outline-white.svg'

const _props = defineProps({
  noimg: String,
  title: String,
  ifFlag: Boolean,
  balanceLabel: {
    type: String,
    default: '帳戶餘額',
  },
  showStats: {
    type: Boolean,
    default: true,
  },
  subLabel: {
    type: String,
    default: '今日獲利',
  },
  modeLabel: {
    type: String,
    default: '極速期貨',
  },
  lightNav: {
    type: Boolean,
    default: false,
  },
})

const { fetchGetUserBalance, fetchGlobalUserInfo } = useGlobalData()
const user = useUserStore()
const timer = ref()
const router = useRouter()

async function getBalance() {
  fetchGlobalUserInfo()
  timer.value = setInterval(() => {
    fetchGetUserBalance()
  }, 3000)
}

function goBack() {
  router.back()
}

onMounted(() => {
  getBalance()
})
onUnmounted(() => {
  clearInterval(timer.value)
})
</script>

<template>
  <div class="trade-balance">
    <van-nav-bar
      v-if="ifFlag"
      class="trade-balance__nav"
      :class="{ 'trade-balance__nav--light': lightNav }"
      left-arrow
      :title="title"
      @click-left="goBack"
    />
    <div class="trade-balance__card">
      <div class="trade-balance__main">
        <div class="trade-balance__info">
          <p class="trade-balance__label">
            {{ balanceLabel }}
          </p>
          <p class="trade-balance__amount">
            <span class="trade-balance__currency">¥</span>
            {{ formatAmount(user.balance, 2) }}
          </p>
          <div v-if="showStats" class="trade-balance__badge">
            <div i-carbon:chart-line-smooth class="text-[12px]"></div>
            <span>{{ modeLabel }}</span>
          </div>
        </div>
        <div v-if="!noimg" class="trade-balance__wallet">
          <img :src="walletIcon" alt="" />
        </div>
      </div>

      <div v-if="showStats" class="trade-balance__stats">
        <div class="trade-balance__stat">
          <span class="trade-balance__stat-label">{{ subLabel }}</span>
          <span class="trade-balance__stat-value">
            ¥ {{ formatAmount(user.userInfo?.profit ?? 0, 2) }}
          </span>
        </div>
        <div class="trade-balance__stat">
          <span class="trade-balance__stat-label">交易時間</span>
          <span class="trade-balance__stat-value">7×24 T+0</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.trade-balance {
  width: 94%;
  margin: 0 auto;

  &__nav {
    background: transparent;

    :deep(.van-nav-bar) {
      background: transparent;
    }

    :deep(.van-hairline--bottom::after) {
      display: none;
    }

    :deep(.van-nav-bar__title) {
      color: #222 !important;
    }

    :deep(.van-nav-bar .van-icon) {
      color: #222 !important;
    }

    &--light {
      :deep(.van-nav-bar__title) {
        color: #fff !important;
      }

      :deep(.van-nav-bar .van-icon) {
        color: #fff !important;
      }
    }
  }

  &__card {
    position: relative;
    overflow: hidden;
    padding: 16px 16px 14px;
    border-radius: 16px;
      background:
        radial-gradient(circle at 88% -20%, rgba(255, 194, 14, 0.28), transparent 42%),
        linear-gradient(135deg, #0047AB 0%, #003087 52%, #00256A 100%);
    box-shadow: 0 10px 24px rgba(0, 48, 135, 0.22);

    &::before {
      content: '';
      position: absolute;
      top: -28%;
      right: -12%;
      width: 72%;
      height: 88%;
      pointer-events: none;
      background:
        radial-gradient(ellipse at 30% 40%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 65%),
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 80' fill='none'%3E%3Cpath d='M0 40 Q50 10 100 40 T200 40' stroke='rgba(255,255,255,0.14)' stroke-width='2'/%3E%3Cpath d='M0 55 Q50 25 100 55 T200 55' stroke='rgba(255,255,255,0.1)' stroke-width='2'/%3E%3Cpath d='M0 25 Q50 55 100 25 T200 25' stroke='rgba(255,255,255,0.08)' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / cover;
    }
  }

  &__main {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  &__info {
    min-width: 0;
    flex: 1;
  }

  &__label {
    font-size: 13px;
    line-height: 1.2;
    color: rgba(255, 255, 255, 0.92);
  }

  &__amount {
    margin-top: 8px;
    font-size: 32px;
    font-weight: 700;
    line-height: 1.1;
    color: #fff;
  }

  &__currency {
    margin-right: 4px;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-top: 10px;
    padding: 3px 8px;
    font-size: 11px;
    color: #003087;
    background: #FFC20E;
    border-radius: 999px;
  }

  &__wallet {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    margin-top: 2px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.16);

    img {
      width: 28px;
      height: 28px;
      object-fit: contain;
    }
  }

  &__stats {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 14px;
  }

  &__stat {
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.18);
  }

  &__stat-label {
    display: block;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.85);
  }

  &__stat-value {
    display: block;
    margin-top: 6px;
    font-size: 15px;
    font-weight: 600;
    color: #fff;
  }
}
</style>
