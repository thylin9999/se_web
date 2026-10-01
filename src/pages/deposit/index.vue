<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import walletIcon from '~/assets/images/icons/wallet/outline-white.svg'
const { t } = useI18n()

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
    showFailToast(t('deposit.minAmount', { limit: rate.limit }))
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
    showFailToast(t('trade.pleaseMoney'))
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
    <NavBar :title="t('deposit.title')" />

    <div class="px-[16px] pb-[120px] pt-[12px]">
      <div class="asset-card">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-[13px] text-white/90">
              {{ t('deposit.totalAssets') }}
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
              {{ t('deposit.totalIncome') }}
            </p>
            <p class="mt-[6px] text-[16px] font-500 text-white">
              {{ investInfo ? formatAmount(investInfo.total_income) : '0.00' }}
            </p>
          </div>
          <div class="profit-box">
            <p class="text-[12px] text-white/85">
              {{ t('deposit.yesterdayIncome') }}
            </p>
            <p class="mt-[6px] text-[16px] font-500 text-white">
              {{ investInfo ? formatAmount(investInfo.yesterday_income) : '0.00' }}
            </p>
          </div>
        </div>
      </div>

      <div class="mt-[20px]">
        <div class="section-title">
          {{ t('deposit.plans') }}
        </div>

        <div
          class="plan-card"
          :class="{ active: depositType === 1 }"
          @click="depositType = 1"
        >
          <div class="flex items-center">
            <span class="plan-name">{{ t('deposit.days', { n: investInfo && investInfo.one_day }) }}</span>
            <span class="plan-rate">
              <span i-carbon:chart-line-smooth class="mr-[2px] text-[14px]"></span>
              +{{ rateMap.oneDay.rate }}%
            </span>
          </div>
          <div class="mt-[14px] flex items-end justify-between gap-[12px]">
            <div class="flex-1">
              <p class="mb-[6px] text-[12px] text-[#999]">
                {{ t('common.amount') }}
              </p>
              <van-field
                v-model="oneday"
                class="amount-field"
                :placeholder="t('common.pleaseAmount')"
                type="number"
              />
            </div>
            <div class="min-w-[72px] text-right">
              <p class="mb-[6px] text-[12px] text-[#999]">
                {{ t('common.income') }}
              </p>
              <p class="text-[18px] font-600 text-[#FF6600]">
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
            <span class="plan-name">{{ t('deposit.days', { n: investInfo && investInfo.fifteen_day }) }}</span>
            <span class="plan-rate">
              <span i-carbon:chart-line-smooth class="mr-[2px] text-[14px]"></span>
              +{{ rateMap.fifteen.rate }}%
            </span>
          </div>
          <div class="mt-[14px] flex items-end justify-between gap-[12px]">
            <div class="flex-1">
              <p class="mb-[6px] text-[12px] text-[#999]">
                {{ t('common.amount') }}
              </p>
              <van-field
                v-model="fifteen"
                class="amount-field"
                :placeholder="t('common.pleaseAmount')"
                type="number"
              />
            </div>
            <div class="min-w-[72px] text-right">
              <p class="mb-[6px] text-[12px] text-[#999]">
                {{ t('common.income') }}
              </p>
              <p class="text-[18px] font-600 text-[#FF6600]">
                {{ fifteenIncome }}
              </p>
            </div>
          </div>
        </div>

        <!-- 暂时隐藏 180天(half_year) 与 365天(one_year) 方案 -->

        <div class="btns mt-[28px] flex justify-center gap-[16px]">
          <button class="btn-out" type="button" @click="toDepositRecord">
            {{ t('deposit.transferOut') }}
          </button>
          <button class="btn-in" type="button" @click="moveIn">
            {{ t('deposit.transferIn') }}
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
  background: #FFF7F0;
}

.asset-card {
  padding: 18px 16px 16px;
  border-radius: 16px;
  background: linear-gradient(135deg, #FF9A4D 0%, #FF6600 55%, #E85A00 100%);
  box-shadow: 0 10px 24px rgba(255, 102, 0, 0.25);
}

.profit-box {
  flex: 1;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.18);
}

.section-title {
  margin-bottom: 12px;
  color: #FF6600;
  font-size: 16px;
  font-weight: 600;
}

.plan-card {
  margin-bottom: 12px;
  padding: 16px;
  background: #fff;
  border: 1px solid rgba(255, 102, 0, 0.12);
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(255, 102, 0, 0.06);
  opacity: 0.72;
  transition: all 0.15s ease;

  &.active {
    opacity: 1;
    border-color: rgba(255, 102, 0, 0.45);
    box-shadow: 0 6px 16px rgba(255, 102, 0, 0.12);
  }
}

.plan-name {
  color: #FF6600;
  font-size: 16px;
  font-weight: 700;
}

.plan-rate {
  display: inline-flex;
  align-items: center;
  margin-left: 12px;
  color: #FF6600;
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
  color: #FF6600;
  background: #fff;
  border: 1px solid #FF6600;
}

.btn-in {
  color: #fff;
  background: #FF6600;
  border: 1px solid #FF6600;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF6600 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }

  .amount-field {
    padding: 8px 12px;
    background: #fff;
    border: 1px solid rgba(255, 102, 0, 0.35);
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
