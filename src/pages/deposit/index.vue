<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import TotalBalance from '../trade/TotalBalance.vue'
import back from '~/assets/images/home/arrow-right.png'
import headerBg from '~/assets/images/trade/header_bg.png'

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
}

// 定期存入
const isValidate = ref(true)
const oneday = ref(null)
const fifteen = ref(null)
const onedayIncome = computed(() => oneday.value ? (oneday.value * rateMap.oneDay.rate / 100).toFixed(2) : '0.00')
const fifteenIncome = computed(() => fifteen.value ? (fifteen.value * rateMap.fifteen.rate / 100).toFixed(2) : '0.00')

function validate(type: string) {
  const rate = type === 'oneday' ? rateMap.oneDay : rateMap.fifteen
  const value = (type === 'oneday' ? oneday.value : fifteen.value) || 0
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
  const money = depositType.value === 1 ? oneday.value : fifteen.value
  if (!money) {
    showFailToast('请输入金额')
    return
  }
  validate(depositType.value === 1 ? 'oneday' : 'fifteen')
  if (!isValidate.value)
    return

  const {
    code,
    msg,
  } = await depositIn({
    money,
    duration: depositType.value === 1 ? investInfo.value.one_day : investInfo.value.fifteen_day,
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
    <div class="content w-full">
      <div class="des-box bg-primary" >
        <span class="title-top-dingqi display-block w-full text-center text-[24px] line-height-[54px]">
          <img class="back" :src="back" alt="" @click="goBack" />
          <span class="mr-[46px]">定期</span>
        </span>
        <div class="box-1">
          <div
            class="box-deposit m-auto h-[100px] flex bg-contain bg-no-repeat"
          >
            <TotalBalance />
          </div>
        </div>
        <div class="box-prof relative z-2 m-auto w-[100%] flex flex-center pb-[20px] pt-[20px]">
          <div class="flex flex-1 flex-col text-center">
            <span class="text-base text-[#fff]">總收益</span>
            <span class="mt-[10px] text-xl text-[#FFA900]">{{ investInfo ? formatAmount(investInfo.total_income)
              : '0.00'
            }}</span>
          </div>
          <div class="flex flex-1 flex-col text-center">
            <span class="text-base text-[#fff]">昨日收益</span>
            <span
              class="mt-[10px] text-xl text-[#fff]"
            >{{ investInfo ? formatAmount(investInfo.yesterday_income)
              : '0.00'
            }}</span>
          </div>
        </div>
      </div>

      <div class="invest-section relative m-auto h-[387px] w-[340px] px-[25px] pb-[20px] pt-[20px]">
        <div class="txt-title text-center">
          貨幣轉入
        </div>
        <div class="form mt-[30px]">
          <div
            class="row" :class="{
              'opacity-[0.5]': depositType !== 1,
            }" @click="depositType = 1"
          >
            <div class="title">
              <span class="text-[16px] font-500">定{{ investInfo && investInfo.one_day }}天</span>
              <span class="ml-[20px] text-[14px] text-[#0F9954]">+{{ rateMap.oneDay.rate }}%</span>
            </div>
            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[220px] bg-[#🌬️飞枫]">
                <van-field
                  v-model="oneday" placeholder="请输入金額" class="bg-transparent" label-width="40"
                  type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-[14px]">收益</span>
                <span class="mt-[10px] text-[18px] font-semibold text-[#0F9954]">{{ onedayIncome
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
            <div class="title">
              <span class="text-[16px] font-500">定{{ investInfo && investInfo.fifteen_day }}天</span>
              <span class="ml-[20px] text-[14px] text-[#0F9954]">+{{ rateMap.fifteen.rate }}%</span>
            </div>

            <div class="mt-[20px] h-[40px] flex flex-between-center">
              <div class="w-[225px] bg-[#f5f5f5]">
                <van-field
                  v-model="fifteen" placeholder="请输入金額" label-width="40" type="number"
                  label="金額:"
                />
              </div>
              <div class="flex flex-col text-center">
                <span class="text-[14px]">收益</span>
                <span class="mt-[10px] text-[18px] font-semibold text-[#0F9954]">{{ fifteenIncome
                }}</span>
              </div>
            </div>
          </div>
          <div class="mb-[20px] mt-[20px] h-[1px] w-full bg-[#F1F1F1]"></div>
          <div class="btns flex flex-center text-center">
            <div class="box h-[44px] w-[148px]" @click="toDepositRecord">
              <span class=" lh-[40px] border-[#00344D text-[#00344D] border-1px border-solid">轉出</span>
            </div>
            <div class="box  is-active ml-[20px] h-[44px] w-[148px]">
              <span
                class="border-[#00344D] bg-primary text-[#fff] border-1px border-solid lh-[40px]"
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
.des-box{
    background-repeat: no-repeat;
    background-size: 100% 100%;
}

.box-1, .title-top-dingqi {
    color: #fff;
    //margin-top: -1px;
    //background-image: linear-gradient(to right, #002131 0%, #163C4E 100%);
}

.box-deposit {
    width: 90%;
    margin: auto;
    border-radius: 15px 15px 0 0;
}

.back {
    float: left;
    margin: 14px 20px;
    width: 12px;
    transform: rotate(180deg);
}

.body {

    min-height: calc(100vh - 55px);

    .invest-section {
        background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.50) 0%, #FFFFFF 99%);
        border: 2px solid #FFFFFF;
        border-radius: 10px;
    }

    .btns {
        span {
            border-radius: 23px;
            font-size: 18px;
            width: 144px;
            height: 40px;
            display: inline-block;
            position: relative;
            margin-top: 1px;
            box-sizing: border-box;

            &.is-active {
                color: #fff;
                border-radius: 25px;
                // background-image: linear-gradient(180deg, #00344D 0%, #006799 100%);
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

.box-prof {
    color: #fff;
    background-image: linear-gradient(180deg, rgba(14, 50, 68, .1) 90%, #fff 100%);
}
</style>
