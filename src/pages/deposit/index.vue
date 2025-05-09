<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import TotalBalance from './TotalBalance.vue'
import back from '~/assets/images/home/arrow-right.png'

const investInfo = ref<any>(null)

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
const halfYear = ref(null)
const oneYear = ref(null)
const onedayIncome = computed(() => oneday.value ? (oneday.value * rateMap.oneDay.rate / 100).toFixed(2) : '0.00')
const fifteenIncome = computed(() => fifteen.value ? (fifteen.value * rateMap.fifteen.rate / 100).toFixed(2) : '0.00')
const halfYearIncome = computed(() => halfYear.value ? (halfYear.value * rateMap.halfYear.rate / 100).toFixed(2) : '0.00')
const oneYearIncome = computed(() => oneYear.value ? (oneYear.value * rateMap.oneYear.rate / 100).toFixed(2) : '0.00')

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
  if (type === 'halfYear') {
    rate = rateMap.halfYear
    value = halfYear.value
  }
  if (type === 'oneYear') {
    rate = rateMap.oneYear
    value = oneYear.value
  }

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
  if (depositType.value === 3)
    money = halfYear.value
  if (depositType.value === 4)
    money = oneYear.value

  if (!money) {
    showFailToast('请输入金额')
    return
  }
  // validate(depositType.value === 1 ? 'oneday' : 'fifteen')
  validate(['', 'oneday', 'fifteen', 'halfYear', 'oneYear'][depositType.value])

  if (!isValidate.value)
    return

  const {
    code,
    msg,
  } = await depositIn({
    money,
    // duration: depositType.value === 1 ? investInfo.value.one_day : investInfo.value.fifteen_day,
    duration: ['', investInfo.value.one_day, investInfo.value.fifteen_day, investInfo.value.half_year, investInfo.value.one_year][depositType.value],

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
  <div class="body h-full">
    <div class="content h-[130%] w-full">
      <span class="title-top-dingqi display-block w-full text-center text-[24px] line-height-[54px]">
        <img class="back w-[10px]" :src="back" alt="" @click="goBack" />
        <span class="mr-[46px] text-[#000]">定期</span>
      </span>
      <div class="box-1 relative h-[140px]">
        <div
          class="box-deposit relative top-4 m-auto bg-contain bg-no-repeat"
        >
          <img class="absolute right-2 top-0 w-[100px]" src="../../assets/images/home/top-con.png" alt="" />
          <TotalBalance />
          <div
            class="profit m-auto w-[90%] flex flex-center rounded-[10px] bg-[#fff] pb-[10px] pt-[10px]"
          >
            <div class="flex flex-1 flex-col text-center">
              <span class="text-base text-[#000]">總收益</span>
              <span class="mt-[2px] text-base text-[#000]">{{ investInfo ? formatAmount(investInfo.total_income)
                : '0.00'
              }}</span>
            </div>
            <div class="flex flex-1 flex-col text-center">
              <span class="text-base text-[#000]">昨日收益</span>
              <span
                class="mt-[2px] text-base text-[#000]"
              >{{ investInfo ? formatAmount(investInfo.yesterday_income)
                : '0.00'
              }}</span>
            </div>
          </div>
        </div>
      </div>

      <div
        class="invest-section relative m-auto mt-[20px] w-[340px] px-[25px] pb-[10px]"
      >
        <div class="txt-title pt-[16px]">
          貨幣轉入
        </div>
        <div class="form mt-[30px]">
          <div
            class="row" :class="{
              'opacity-[0.5]': depositType !== 1,
            }" @click="depositType = 1"
          >
            <div class="title px-[10px]">
              <span class="text-[16px] font-500 text-[#000]">定{{ investInfo && investInfo.one_day
              }}天</span>
              <span class="ml-[20px] text-[14px] text-[#000]">+{{ rateMap.oneDay.rate }}%</span>
            </div>
            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[200px] rounded-2 bg-[#fff]">
                <van-field
                  v-model="oneday" placeholder="请输入金額" class="bg-transparent" label-width="40"
                  type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-right text-[14px]">收益</span>
                <span class="mt-[10px] text-[18px] font-semibold text-[#000]">{{ onedayIncome
                }}</span>
              </div>
            </div>
          </div>
          <div class="my-[14px] h-[1px] w-full bg-[#F1F1F1]"></div>
          <div
            class="row" :class="{
              'opacity-[0.5]': depositType !== 2,
            }" @click="depositType = 2"
          >
            <div class="title px-[10px]">
              <span class="font-500 text-[#000]">定{{ investInfo && investInfo.fifteen_day }}天</span>
              <span class="ml-[20px] text-[14px] text-[#000]">+{{ rateMap.fifteen.rate }}%</span>
            </div>

            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[200px] rounded-2 bg-[#fff]">
                <van-field
                  v-model="fifteen" placeholder="请输入金額" label-width="40" type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-right text-[14px]">收益</span>
                <span class="mt-[10px] text-[18px] font-semibold text-[#000]">{{ fifteenIncome
                }}</span>
              </div>
            </div>
          </div>
          <div class="my-[14px] h-[1px] w-full bg-[#F1F1F1]"></div>

          <div
            class="row" :class="{
              'opacity-[0.5]': depositType !== 3,
            }" @click="depositType = 3"
          >
            <div class="title px-[10px]">
              <span class="font-500 text-[#000]">定{{ investInfo && investInfo.half_year }}天</span>
              <span class="ml-[20px] text-[14px] text-[#000]">+{{ rateMap.halfYear.rate }}%</span>
            </div>

            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[200px] rounded-2 bg-[#fff]">
                <van-field
                  v-model="halfYear" placeholder="请输入金額" label-width="40" type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-right text-[14px]">收益</span>
                <span class="mt-[10px] text-[18px] font-semibold text-[#000]">{{ halfYearIncome
                }}</span>
              </div>
            </div>
          </div>

          <div class="my-[14px] h-[1px] w-full bg-[#F1F1F1]"></div>
          <div
            class="row" :class="{
              'opacity-[0.5]': depositType !== 4,
            }" @click="depositType = 4"
          >
            <div class="title px-[10px]">
              <span class="font-500 text-[#000]">定{{ investInfo && investInfo.one_year }}天</span>
              <span class="ml-[20px] text-[14px] text-[#000]">+{{ rateMap.oneYear.rate }}%</span>
            </div>

            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[200px] rounded-2 bg-[#fff]">
                <van-field
                  v-model="oneYear" placeholder="请输入金額" label-width="40" type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-right text-[14px]">收益</span>
                <span class="mt-[10px] text-[18px] font-semibold text-[#000]">{{ oneYearIncome
                }}</span>
              </div>
            </div>
          </div>
          <div class="my-[14px] h-[1px] w-full bg-[#F1F1F1]"></div>

          <div class="btns flex flex-center text-center">
            <div class="box h-[44px] w-[148px]" @click="toDepositRecord">
              <span class="is-active lh-[40px] text-[#127DB3]">轉出</span>
            </div>
            <div class="box ml-[20px] h-[44px] w-[148px]">
              <span
                class="border-1px border-[#0099E6] border-solid lh-[40px] text-[#fff]"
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
.box-1 {
    //background: linear-gradient(to right, #E8EFFF 0%, #E8EFFF 100%);
  background-image: url("../../assets/images/user/user-bg.png");
  background-size: 100% 100%;
  background-repeat: no-repeat;
}

.box-deposit {
    width: 90%;
    margin: auto;
    border-radius: 15px;
    //background-image: url("../../assets/images/home/top_bg.png");
    //background-repeat: no-repeat;
    //background-size: 100% 100%;
    //background: linear-gradient(to bottom, #ffffff 0%, #fff 100%);
    //background-color: red;
}

.profit {
    //background: linear-gradient(18.52deg, #ffffff 0%, #fff 100%);
}

.back {
    float: left;
    margin: 14px 20px;
}

.body {

    min-height: calc(100vh - 55px);

    .invest-section {
        background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.50) 0%, #FFFFFF 99%);
        //border: 2px solid #FFFFFF;
        border-radius: 14px;
    }

    .btns {
        span {
            border-radius: 10px;
            font-size: 18px;
            width: 144px;
            height: 40px;
            display: inline-block;
            position: relative;
            background-color: #0099E6;
            margin-top: 1px;
            box-sizing: border-box;

            &.is-active {
                border: 1px solid #127DB3;
                background-color: #fff;
                //background-image: linear-gradient(-66deg, #B38324 0%, #CCA352 96%);
            }

        }
    }
}

.txt-title {
    font-size: 22px;
    color: #222222;
    text-align: center;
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
    //background: linear-gradient(90deg, #ff8976 0%, #ff644a 100%);
    //background: url("../../../src/assets/images/trade/title_bg.png") no-repeat;
    //background-size: 60% 100%;
}
</style>
