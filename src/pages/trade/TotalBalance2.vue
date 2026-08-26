<script lang="ts" setup>
import userBalance from '~/assets/images/user/img_wallet.png'

const props = defineProps({
  noimg: String,
  title: String,
  ifFlag: Boolean,
  balanceLabel: {
    type: String,
    default: '帳戶餘額（¥）',
  },
})
const { fetchGetUserBalance } = useGlobalData()
const user = useUserStore()
const timer = ref()
const router = useRouter()

async function getBalance() {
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
  <div class="trade-balance m-auto w-[94%]">
    <van-nav-bar
      v-if="ifFlag"
      class="trade-balance__nav"
      left-arrow
      :title="title"
      @click-left="goBack"
    />
    <div class="trade-balance__card h-[120px] w-[100%] flex items-center rounded-2">
      <div class="w-[100%] flex flex-col px-[20px]">
        <div class="trade-balance__label">
          {{ balanceLabel }}
        </div>
        <div class="trade-balance__amount">
          {{ formatAmount(user.balance, 2) }}
        </div>
      </div>
      <img v-if="!noimg" :src="userBalance" alt="" class="trade-balance__wallet" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.trade-balance {
  &__nav {
    background: transparent;

    :deep(.van-nav-bar__title),
    :deep(.van-icon) {
      color: #fff !important;
    }
  }

  &__card {
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #FFB380 0%, #FF9955 48%, #FF6600 100%);
    box-shadow: 0 6px 18px rgba(255, 102, 0, 0.22);

    &::before,
    &::after {
      content: '';
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.12);
      pointer-events: none;
    }

    &::before {
      top: -24px;
      right: -8px;
      width: 90px;
      height: 90px;
    }

    &::after {
      bottom: -34px;
      left: -18px;
      width: 110px;
      height: 110px;
    }
  }

  &__label {
    position: relative;
    z-index: 1;
    font-size: 16px;
    line-height: 20px;
    color: rgba(255, 255, 255, 0.92);
  }

  &__amount {
    position: relative;
    z-index: 1;
    margin-top: 5px;
    font-size: 36px;
    font-weight: 700;
    line-height: 1.1;
    color: #fff;
  }

  &__wallet {
    position: relative;
    z-index: 1;
    height: 92px;
    margin: 0 20px;
    opacity: 0.96;
  }
}
</style>
