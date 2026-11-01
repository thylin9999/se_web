<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import walletIcon from '~/assets/images/icons/wallet/outline-white.svg'

const investInfo = ref<any>(null)
const user = useUserStore()
const { fetchGetUserBalance } = useGlobalData()
const balanceTimer = ref()

async function fetchData() {
  const {
    code,
    data,
  } = await getInvestMents()
  if (code === 200)
    investInfo.value = data
}

const commonStore = useCommonStore()
const rateMap = {
  oneDay: {
    rate: commonStore.config.one_day_rate,
    limit: commonStore.config.one_day_limit,
  },
  fifteen: {
    rate: commonStore.config.fifteen_day_rate,
    limit: commonStore.config.fifteen_day_limit,
  },
  halfYear: {
    rate: commonStore.config.half_year_rate,
    limit: commonStore.config.half_year_limit,
  },
  oneYear: {
    rate: commonStore.config.one_year_rate,
    limit: commonStore.config.one_year_limit,
  },

}

// 定期存入
const isValidate = ref(true)
const oneday = ref(null)
const fifteen = ref(null)
// const halfYear = ref(null)
// const oneYear = ref(null)
const onedayIncome = computed(() => oneday.value ? (oneday.value * rateMap.oneDay.rate / 100).toFixed(2) : '0.00')
const fifteenIncome = computed(() => fifteen.value ? (fifteen.value * rateMap.fifteen.rate / 100).toFixed(2) : '0.00')
// const halfYearIncome = computed(() => halfYear.value ? (halfYear.value * rateMap.halfYear.rate / 100).toFixed(2) : '0.00')
// const oneYearIncome = computed(() => oneYear.value ? (oneYear.value * rateMap.oneYear.rate / 100).toFixed(2) : '0.00')

function validate(type: string) {
  // const rate = type === 'oneday' ? rateMap.oneDay : rateMap.fifteen
  // const value = (type === 'oneday' ? oneday.value : fifteen.value) || 0
  let rate: any, value: any
  if (type === 'oneday') {
    rate = rateMap.oneDay
    value = oneday.value
  }
  if (type === 'fifteen') {
    rate = rateMap.fifteen
    value = fifteen.value
  }
  // if (type === 'halfYear') {
  //   rate = rateMap.halfYear
  //   value = halfYear.value
  // }
  // if (type === 'oneYear') {
  //   rate = rateMap.oneYear
  //   value = oneYear.value
  // }

  isValidate.value = value - rate.limit >= 0
  if (!isValidate.value)
    showFailToast(`該套餐最低存入${rate.limit}`)
}

// 转出
const router = useRouter()

function toDepositRecord() {
  router.push({
    path: '/my/terminalRecord',
  })
}

// 当前是哪一种
const depositType = ref(1)

// 转入
async function moveIn() {
  // const money = depositType.value === 1 ? oneday.value : fifteen.value
  let money: any
  if (depositType.value === 1)
    money = oneday.value
  if (depositType.value === 2)
    money = fifteen.value
  // if (depositType.value === 3)
  //   money = halfYear.value
  // if (depositType.value === 4)
  //   money = oneYear.value

  if (!money) {
    showFailToast('请输入金额')
    return
  }
  // validate(depositType.value === 1 ? 'oneday' : 'fifteen')
  // validate(['', 'oneday', 'fifteen', 'halfYear', 'oneYear'][depositType.value])
  validate(['', 'oneday', 'fifteen'][depositType.value])

  if (!isValidate.value)
    return

  const {
    code,
    msg,
  } = await depositIn({
    money,
    // duration: depositType.value === 1 ? investInfo.value.one_day : investInfo.value.fifteen_day,
    // duration: ['', investInfo.value.one_day, investInfo.value.fifteen_day, investInfo.value.half_year, investInfo.value.one_year][depositType.value],
    duration: ['', investInfo.value.one_day, investInfo.value.fifteen_day][depositType.value],

  })
  if (code === 200) {
    showSuccessToast(msg)
    router.push({
      path: '/my/terminalRecord',
    })
  }
}

onMounted(() => {
  fetchGetUserBalance()
  fetchData()
  balanceTimer.value = setInterval(() => {
    fetchGetUserBalance()
  }, 3000)
})

onUnmounted(() => {
  clearInterval(balanceTimer.value)
})
</script>

<template>
  <div class="deposit-page">
    <NavBar title="定期存款" />

    <div class="px-[16px] pb-[120px] pt-[12px]">
      <div class="asset-card">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-[13px] text-white/90">
              資產總額 (¥)
            </p>
            <p class="mt-[10px] text-[32px] font-600 leading-none text-white">
              {{ formatAmount(user.balance, 2) }}
            </p>
          </div>
          <img :src="walletIcon" class="mt-[4px] h-[36px] w-[36px] object-contain" alt="" />
        </div>
        <div class="mt-[18px] flex gap-[10px]">
          <div class="profit-box">
            <p class="text-[12px] text-white/85">
              總收益
            </p>
            <p class="mt-[6px] text-[16px] font-500 text-white">
              {{ investInfo ? formatAmount(investInfo.total_income) : '0.00' }}
            </p>
          </div>
          <div class="profit-box">
            <p class="text-[12px] text-white/85">
              昨日收益
            </p>
            <p class="mt-[6px] text-[16px] font-500 text-white">
              {{ investInfo ? formatAmount(investInfo.yesterday_income) : '0.00' }}
            </p>
          </div>
        </div>
      </div>

      <div class="mt-[20px]">
        <div class="section-title">
          定期方案
        </div>

        <div
          class="plan-card"
          :class="{ active: depositType === 1 }"
          @click="depositType = 1"
        >
          <div class="flex items-center">
            <span class="plan-name">定{{ investInfo && investInfo.one_day }}天</span>
            <span class="plan-rate">
              <span i-carbon:chart-line-smooth class="mr-[2px] text-[14px]"></span>
              +{{ rateMap.oneDay.rate }}%
            </span>
          </div>
          <div class="mt-[14px] flex items-end justify-between gap-[12px]">
            <div class="flex-1">
              <p class="mb-[6px] text-[12px] text-[#999]">
                金額
              </p>
              <van-field
                v-model="oneday"
                class="amount-field"
                placeholder="請輸入金額"
                type="number"
              />
            </div>
            <div class="min-w-[72px] text-right">
              <p class="mb-[6px] text-[12px] text-[#999]">
                收益
              </p>
              <p class="text-[18px] font-600 text-[#003087]">
                {{ onedayIncome }}
              </p>
            </div>
          </div>
        </div>

        <div
          class="plan-card"
          :class="{ active: depositType === 2 }"
          @click="depositType = 2"
        >
          <div class="flex items-center">
            <span class="plan-name">定{{ investInfo && investInfo.fifteen_day }}天</span>
            <span class="plan-rate">
              <span i-carbon:chart-line-smooth class="mr-[2px] text-[14px]"></span>
              +{{ rateMap.fifteen.rate }}%
            </span>
          </div>
          <div class="mt-[14px] flex items-end justify-between gap-[12px]">
            <div class="flex-1">
              <p class="mb-[6px] text-[12px] text-[#999]">
                金額
              </p>
              <van-field
                v-model="fifteen"
                class="amount-field"
                placeholder="請輸入金額"
                type="number"
              />
            </div>
            <div class="min-w-[72px] text-right">
              <p class="mb-[6px] text-[12px] text-[#999]">
                收益
              </p>
              <p class="text-[18px] font-600 text-[#003087]">
                {{ fifteenIncome }}
              </p>
            </div>
          </div>
        </div>

        <!-- 暂时隐藏 180天(half_year) 与 365天(one_year) 方案 -->

        <div class="btns mt-[28px] flex justify-center gap-[16px]">
          <button class="btn-out" type="button" @click="toDepositRecord">
            轉出
          </button>
          <button class="btn-in" type="button" @click="moveIn">
            轉入
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.deposit-page {
  min-height: 100%;
  padding-top: 46px;
  background: #F6F4EE;
}

.asset-card {
  padding: 18px 16px 16px;
  border-radius: 16px;
  background:
    radial-gradient(circle at 88% -20%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(135deg, #0047AB 0%, #003087 52%, #00256A 100%);
  box-shadow: 0 10px 24px rgba(0, 48, 135, 0.22);
}

.profit-box {
  flex: 1;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.18);
}

.section-title {
  margin-bottom: 12px;
  color: #003087;
  font-size: 16px;
  font-weight: 600;
}

.plan-card {
  margin-bottom: 12px;
  padding: 16px;
  background: #fff;
  border: 1px solid rgba(0, 48, 135, 0.12);
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(0, 48, 135, 0.06);
  opacity: 0.72;
  transition: all 0.15s ease;

  &.active {
    opacity: 1;
    border-color: #FFC20E;
    box-shadow: 0 6px 16px rgba(0, 48, 135, 0.12);
  }
}

.plan-name {
  color: #003087;
  font-size: 16px;
  font-weight: 700;
}

.plan-rate {
  display: inline-flex;
  align-items: center;
  margin-left: 12px;
  color: #003087;
  font-size: 13px;
}

.btn-out,
.btn-in {
  width: 148px;
  height: 44px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
}

.btn-out {
  color: #003087;
  background: #fff;
  border: 1px solid #003087;
}

.btn-in {
  color: #003087;
  background: #FFC20E;
  border: 1px solid #FFC20E;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #003087 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }

  .amount-field {
    padding: 8px 12px;
    background: #fff;
    border: 1px solid rgba(0, 48, 135, 0.35);
    border-radius: 10px;
  }

  .amount-field .van-field__control {
    color: #333;
  }

  .amount-field .van-cell {
    padding: 0;
    background: transparent;
  }

  .amount-field::after {
    display: none;
  }
}
</style>
