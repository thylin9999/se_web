<script lang="ts" setup>
const props = defineProps({
  noimg: String,
  title: String,
  ifFlag: Boolean,
  /** 底栏「交易」Tab：无返回、通栏红顶 */
  tabMode: {
    type: Boolean,
    default: false,
  },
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
})

const { fetchGetUserBalance, fetchGlobalUserInfo } = useGlobalData()
const user = useUserStore()
const timer = ref()
const router = useRouter()

const showNav = computed(() => props.ifFlag && !props.tabMode)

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
  <div class="sp-balance" :class="{ 'sp-balance--tab': tabMode }">
    <van-nav-bar
      v-if="showNav"
      class="sp-balance__nav"
      left-arrow
      fixed
      :title="title"
      @click-left="goBack"
    />

    <div v-if="tabMode" class="sp-balance__tab-head">
      <span class="sp-balance__mark" aria-hidden="true">永</span>
      <div>
        <p class="sp-balance__tab-title">
          {{ title || '交易' }}
        </p>
        <p class="sp-balance__tab-en">
          Bank SinoPac
        </p>
      </div>
    </div>

    <div
      class="sp-balance__hero"
      :class="{ 'sp-balance__hero--nav': showNav }"
    >
      <div class="sp-balance__main">
        <div class="sp-balance__info">
          <p class="sp-balance__label">
            {{ balanceLabel }}
          </p>
          <p class="sp-balance__amount">
            <span class="sp-balance__currency">¥</span>
            {{ formatAmount(user.balance, 2) }}
          </p>
          <div v-if="showStats && tabMode" class="sp-balance__meta">
            <span>{{ modeLabel }}</span>
            <span class="sp-balance__dot"></span>
            <span>7×24 T+0</span>
          </div>
          <div v-else-if="showStats" class="sp-balance__badge">
            <span>{{ modeLabel }}</span>
          </div>
        </div>
      </div>

      <div v-if="showStats && !tabMode" class="sp-balance__stats">
        <div class="sp-balance__stat">
          <span class="sp-balance__stat-label">{{ subLabel }}</span>
          <span class="sp-balance__stat-value">
            ¥ {{ formatAmount(user.userInfo?.profit ?? 0, 2) }}
          </span>
        </div>
        <div class="sp-balance__stat">
          <span class="sp-balance__stat-label">交易時間</span>
          <span class="sp-balance__stat-value">7×24 T+0</span>
        </div>
      </div>

      <div v-if="showStats && tabMode" class="sp-balance__tab-stats">
        <div class="sp-balance__tab-stat">
          <span>{{ subLabel }}</span>
          <strong>¥ {{ formatAmount(user.userInfo?.profit ?? 0, 2) }}</strong>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.sp-balance {
  width: 100%;
  max-width: 100%;

  &--tab {
    background: #D0121A;
  }

  &__nav {
    background: #D0121A !important;

    :deep(.van-nav-bar__content) {
      background: #D0121A !important;
    }

    :deep(.van-nav-bar__title),
    :deep(.van-icon) {
      color: #fff !important;
    }
  }

  &__tab-head {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 16px 0;
    color: #fff;
  }

  &__mark {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: #D0121A;
    font-size: 18px;
    font-weight: 700;
    background: #fff;
    border-radius: 50%;
  }

  &__tab-title {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    line-height: 1.1;
  }

  &__tab-en {
    margin: 3px 0 0;
    font-size: 11px;
    opacity: 0.85;
  }

  &__hero {
    padding: 16px 16px 18px;
    color: #fff;
    background: #D0121A;

    &--nav {
      margin-top: 46px;
      padding-top: 12px;
    }
  }

  &--tab &__hero {
    padding-top: 12px;
  }

  &__main {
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
    margin: 0;
    font-size: 13px;
    line-height: 1.2;
    color: rgba(255, 255, 255, 0.9);
  }

  &__amount {
    margin: 8px 0 0;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.1;
    color: #fff;
  }

  &__currency {
    margin-right: 4px;
    font-size: 17px;
    font-weight: 600;
  }

  &__badge {
    display: inline-flex;
    margin-top: 10px;
    padding: 3px 8px;
    font-size: 11px;
    background: rgba(255, 255, 255, 0.18);
    border-radius: 4px;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 10px;
    font-size: 12px;
    opacity: 0.9;
  }

  &__dot {
    width: 3px;
    height: 3px;
    background: rgba(255, 255, 255, 0.6);
    border-radius: 50%;
  }

  &__stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 14px;
  }

  &__stat {
    padding: 10px 12px;
    background: rgba(255, 255, 255, 0.14);
    border-radius: 4px;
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

  &__tab-stats {
    display: flex;
    gap: 12px;
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
  }

  &__tab-stat {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 12px;
    opacity: 0.9;

    strong {
      font-size: 16px;
      font-weight: 700;
      color: #fff;
    }
  }
}
</style>
