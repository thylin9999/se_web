<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import TotalBalance from '~/pages/trade/TotalBalance2.vue'

// import TotalBalance from './TotalBalance.vue'

const investInfo = ref<any>(null)
const bgPage = ref('background: linear-gradient(to bottom, #FFF3DC 0%,  #FFF 30%, #FFFFFF 100%);')
const bg = ref('background: linear-gradient(to bottom, #DAE8FF 0%,  #FFFFFF 100%)')

async function fetchData() {
  const {
    code,
    data,
  } = await getInvestMents()
  if (code === 200)
    investInfo.value = data
}

const totalBalance = ref('0.00')

async function fetchTotalBalance() {
  const {
    code,
    data,
  } = await getUserBalance()
  if (code === 200)
    totalBalance.value = data.balance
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

const goBack = function () {
  router.go(-1)
}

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
  fetchTotalBalance()
  fetchData()
})
</script>

<template>
  <div class="body mb-[20px] h-full">
    <div class="mb-[100px] w-full">
      <!--      <span class="title-top-dingqi display-block w-full text-center text-[24px] line-height-[54px]"> -->
      <!--        <img class="back w-[10px]" :src="back" alt="" @click="goBack" /> -->
      <!--        <span class="mr-[46px] text-[#000]">定期</span> -->
      <!--      </span> -->
      <!--      <van-nav-bar -->
      <!--        title="定期存款" -->
      <!--        left-arrow -->
      <!--        @click-left="goBack" -->
      <!--      /> -->
      <TotalBalance :if-flag="true" title="定期存款" :noimg="false" />
      <div class="m-auto mt-[10px] w-[90%]">
        <div :style="bg" class="border border-[#fff] border-solid text-[#333]">
          <!-- 总额 -->
          <!--          <TotalBalance /> -->
          <div
            class="profit h-[60px] w-[100%] flex flex-center"
          >
            <div class="flex flex-1 flex-col text-center">
              <span class="text-base">總獲利</span>
              <span class="mt-[2px] text-base">{{ investInfo ? formatAmount(investInfo.total_income)
                : '0.00'
              }}</span>
            </div>
            <div class="flex flex-1 flex-col text-center">
              <span class="text-base">昨日獲利</span>
              <span
                class="mt-[2px] text-base"
              >{{ investInfo ? formatAmount(investInfo.yesterday_income)
                : '0.00'
              }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="invest-section relative m-auto mt-[20px] w-[100%] px-[25px] pb-[10px]">
        <div class="txt-title pt-[16px]">
          方案
        </div>
        <div class="form mt-[30px]">
          <div
            class="row" :class="{
              'opacity-[0.5]': depositType !== 1,
            }" @click="depositType = 1"
          >
            <div class="title p-[10px]">
              <span class="text-[16px] font-500 text-[#000]">定期{{ investInfo && investInfo.one_day
              }}天</span>
              <span class="ml-[20px] text-[14px] text-[#2563eb]">+{{ rateMap.oneDay.rate }}%</span>
            </div>
            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[225px] border border-1 border-color-[#ccc] rounded-2 border-solid">
                <van-field
                  v-model="oneday" placeholder="请输入金額" class="bg-transparent" label-width="40"
                  type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-[14px]">獲利</span>
                <span class="mt-[10px] text-[18px] text-[#2563eb]">{{ onedayIncome
                }}</span>
              </div>
            </div>
          </div>
          <div class="mb-[20px] mt-[20px] h-[1px] w-full bg-[#F1F1F1]"></div>
          <div
            class="row" :class="{
              'opacity-[0.5]': depositType !== 2,
            }" @click="depositType = 2"
          >
            <div class="title p-[10px]">
              <span class="font-500 text-[#000]">定期{{ investInfo && investInfo.fifteen_day }}天</span>
              <span class="ml-[20px] text-[14px] text-[#2563eb]">+{{ rateMap.fifteen.rate }}%</span>
            </div>

            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[225px] border border-1 border-color-[#ccc] rounded-2 border-solid">
                <van-field
                  v-model="fifteen" placeholder="请输入金額" label-width="40" type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-[14px]">獲利</span>
                <span class="mt-[10px] text-[18px] text-[#2563eb]">{{ fifteenIncome
                }}</span>
              </div>
            </div>
          </div>
          <div class="mb-[20px] mt-[20px] h-[1px] w-full bg-[#F1F1F1]"></div>

          <!-- 暂时隐藏 180天(half_year) 与 365天(one_year) 方案
          <div
            class="row" :class="{
              'opacity-[0.5]': depositType !== 3,
            }" @click="depositType = 3"
          >
            <div class="title p-[10px]">
              <span class="font-500 text-[#000]">定期{{ investInfo && investInfo.half_year }}天</span>
              <span class="ml-[20px] text-[14px] text-[#2563eb]">+{{ rateMap.halfYear.rate }}%</span>
            </div>

            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[225px] border border-1 border-color-[#ccc] rounded-2 border-solid">
                <van-field
                  v-model="halfYear" placeholder="请输入金額" label-width="40" type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-[14px]">獲利</span>
                <span class="mt-[10px] text-[18px] text-[#2563eb]">{{ halfYearIncome
                }}</span>
              </div>
            </div>
          </div>

          <div class="mb-[20px] mt-[20px] h-[1px] w-full bg-[#F1F1F1]"></div>
          <div
            class="row" :class="{
              'opacity-[0.5]': depositType !== 4,
            }" @click="depositType = 4"
          >
            <div class="title p-[10px]">
              <span class="font-500 text-[#000]">定期{{ investInfo && investInfo.one_year }}天</span>
              <span class="ml-[20px] text-[14px] text-[#2563eb]">+{{ rateMap.oneYear.rate }}%</span>
            </div>

            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[225px] border border-1 border-color-[#ccc] rounded-2 border-solid">
                <van-field
                  v-model="oneYear" placeholder="请输入金額" label-width="40" type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-[14px]">獲利</span>
                <span class="mt-[10px] text-[18px] text-[#2563eb]">{{ oneYearIncome
                }}</span>
              </div>
            </div>
          </div>
          <div class="mb-[20px] mt-[20px] h-[1px] w-full bg-[#F1F1F1]"></div>
          -->

          <div class="btns flex flex-center text-center">
            <div class="box h-[44px] w-[148px]" @click="toDepositRecord">
              <span class="is-active lh-[40px] text-[#000]">轉出</span>
            </div>
            <div class="box ml-[20px] h-[44px] w-[148px]">
              <span
                class="border-1px border-[#2563eb] border-solid lh-[40px] text-[#fff]"
                @click="moveIn"
              >轉入</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.body {
    min-height: calc(150vh - 55px);
    .invest-section {
        background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.50) 0%, #FFFFFF 99%);
        border: 2px solid #FFFFFF;
        border-radius: 10px;
    }

    .btns {
        span {
            border-radius: 10px;
            font-size: 18px;
            width: 144px;
            height: 40px;
            display: inline-block;
            position: relative;
            background-color: #2563eb;
            margin-top: 1px;
            box-sizing: border-box;

            &.is-active {
                border: 1px solid #000;
                background-color: #fff;
                //background-image: linear-gradient(-66deg, #B38324 0%, #CCA352 96%);
            }

        }
    }
}

.txt-title {
    font-size: 22px;
    color: #222222;
    letter-spacing: 0.46px;
    line-height: 22px;
}

:deep() {
    .van-cell {
        background-color: transparent;
    }
}

.title {
    width: 100%;
    border-top-left-radius: 10px;
}

.row{
  border: 1px solid #efefef;
  padding: 10px;
  border-radius: 8px;
  background-color: #fff;
}
</style>
