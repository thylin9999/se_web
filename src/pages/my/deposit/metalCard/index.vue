<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import { formatMoney1, formatToNumber } from '~/utils/tools'

const amountList = ['10', '50', '100', '500', '1000', '2000', '5000', '10000']
const common = useCommonStore()
const { toNewWindow } = useNewWindow()
const { fetchGlobalConfigs } = useGlobalData()

const router = useRouter()
const state = reactive({
  currentAmount: '',
  money: '',
  name: '',
  isNext: false,
})

const goldPrice = computed(() => {
  const raw = common.config?.gold_price
  if (raw === undefined || raw === null || raw === '')
    return 0
  const price = Number(String(raw).trim())
  return Number.isFinite(price) && price > 0 ? price : 0
})

onMounted(async () => {
  await fetchGlobalConfigs()
})

const cnyAmount = computed(() => {
  const grams = Number(formatToNumber(state.money))
  if (!grams || !goldPrice.value)
    return 0
  return Number((grams * goldPrice.value).toFixed(4))
})

function validateCnyRange(showToast = true) {
  if (!goldPrice.value) {
    if (showToast)
      showFailToast('金價未配置，請聯繫客服')
    return false
  }
  const cny = cnyAmount.value
  if (
    !(
      +common.config.depost_min <= cny
      && cny <= +common.config.depost_max
      && cny > 0
    )
  ) {
    if (showToast) {
      showFailToast(
        `單筆存入範圍：${formatMoney1(common.config.depost_min)} - ${formatMoney1(common.config.depost_max)} CNY`,
      )
    }
    return false
  }
  return true
}

function handleAmount(val: string) {
  state.currentAmount = val
  state.money = formatToNumber(val)
}
function toNext() {
  state.money = formatToNumber(state.money)
  if (!state.name) {
    showFailToast('請輸入存款人姓名')
    return
  }
  if (!state.money) {
    showFailToast('請輸入充值克数')
    return
  }
  if (!validateCnyRange())
    return
  state.isNext = true
}

function toPage(path: string) {
  // router.push(path)  内嵌客服页面暂停使用
  toNewWindow(common.config.kefu_link) // 改为外链
}
async function onSubmit() {
  if (!validateCnyRange())
    return
  const res = await userRecharge({
    name: state.name,
    money: formatToNumber(state.money),
    style: 4, // 贵金属
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    // toPage('/my/rechargeRecord')
    await router.push({ path: '/my/rechargeRecord' })
  }
}

function formatter(value: string) {
  return formatMoney1(value)
}
</script>

<template>
  <div class="deposit-sub-page h-full w-full">
    <NavBar title="貴金屬存入" />
    <div class="w-full p-[20px]">
      <h2 v-if="!state.isNext" class="mb-[10px] text-md">
        存入克数
      </h2>
      <van-form @submit="onSubmit">
        <template v-if="!state.isNext">
          <van-field
            v-model="state.money" :formatter="formatter" format-trigger="onChange" class="app-money"
            name="money" label="" placeholder="請輸入存款克数" :rules="[
              { required: true, message: '請輸入存款克数' },
              {
                validator: (value) => {
                  const val = formatToNumber(value)
                  return isPositiveNumber.test(val)
                },
                message: '請輸入正整數',
              },
              {
                validator: () => validateCnyRange(false),
                message: `單筆存入範圍：${formatMoney1(common.config.depost_min)} - ${formatMoney1(common.config.depost_max)} CNY`,
              }]"
            @update:model-value="(value:any) => {
              state.currentAmount = value.replace(/\D/g, '')
            }"
          />
          <div class="mt-[10px] w-full flex-start-center py-[10px] text-sm">
            <span class="text-assist7">單筆存款限額(CNY)：</span>
            <span class="text-[#222]">{{ formatMoney1(common.config.depost_min) }} - {{
              formatMoney1(common.config.depost_max) }}
            </span>
          </div>
          <h2 class="my-[20px] text-md">
            選擇克数
          </h2>
          <div class="flex-start-center-warp">
            <div
              v-for="(item, index) in amountList" :key="index" class="mb-[14px] w-[25%] flex-center"
              @click="handleAmount(`${item}`)"
            >
              <div
                class="h-[30px] w-[72px] flex-center rounded-[8px] bg-white shadow-base"
                :class="
                  state.currentAmount === item && 'amount-active'
                "
              >
                {{ formatMoney1(`${item}`) }}
              </div>
            </div>
          </div>
          <div class="mt-[10px] w-full border-b-solid border-light">
            <van-field
              v-model="state.name" name="name" label="存款人姓名" placeholder="請填寫存款人姓名"
              :rules="[{ required: true, message: '請填寫存款人姓名' }]"
            />
          </div>

          <div class="mt-[30px] w-full flex-center">
            <div class="w-[300px]">
              <van-button color="#FF6600" native-type="submit" round block @click="toNext">
                提交
              </van-button>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="">
            <div @click="toPage('/customer')">
              <!--              <van-field -->
              <!--                name="card_name" label="收款銀行" required placeholder="請聯繫在線客服獲取收款銀行" -->
              <!--                :rules="[{ message: '請輸入收款銀行' }]" -->
              <!--              /> -->
              <!--              <van-field -->
              <!--                name="card_name" label="收款戶名" required placeholder="請聯繫在線客服獲取收款戶名" -->
              <!--                :rules="[{ message: '請輸入收款戶名' }]" -->
              <!--              /> -->
              <!--              <van-field -->
              <!--                name="card_name" label="收款賬號" required placeholder="請聯繫在線客服獲取收款賬號" -->
              <!--                :rules="[{ message: '請輸入收款賬號' }]" -->
              <!--              /> -->
              <!--              <van-field -->
              <!--                name="card_name" label="開戶支行" required placeholder="請聯繫在線客服獲取開戶支行" -->
              <!--                :rules="[{ message: '請輸入開戶支行' }]" -->
              <!--              /> -->
            </div>
            <div class="text-[15px] lh-[50px] text-[#323233]">
              <p>存款人信息</p>
              <div>
                <span class="mr-[14px] display-inline-block w-[75px]">存入克数</span>
                <span>{{ state.money }}</span>
              </div>
              <div>
                <span class="mr-[14px] display-inline-block w-[75px]">存款人姓名</span>
                <span>{{ state.name }}</span>
              </div>
            </div>
            <div class="mt-[30px] w-full flex-center">
              <div class="w-[300px]">
                <van-button round block class="!text-[15px]" type="primary" native-type="submit">
                  請完成支付後 提交訂單
                </van-button>
              </div>
            </div>
          </div>
        </template>
      </van-form>
      <div v-if="state.money && goldPrice" class="my-[14px] w-full text-assist5">
        <p class="mb-[4px]">
          存入克数：
          <span>{{ formatToNumber(state.money) }}g ≈ </span>
          <span class="text-[#FF6600]">{{ cnyAmount.toFixed(4) }}CNY</span>
        </p>
        <p>参考汇率为1g ≈ {{ goldPrice }}CNY</p>
      </div>
      <div v-else-if="state.money && !goldPrice" class="my-[14px] w-full text-[#FF6600] text-assist5">
        金價未配置，請聯繫客服
      </div>
      <div class="light-[16px] mt-[40px] w-full lh-[18px] text-assist8">
        <p>溫馨提醒</p>
        <p class="mt-[8px]">
          <span class="text-[#FF6600]">為確保您的款項及時到賬，</span>
          <span>請您留意以下內容</span>
        </p>
        <!--        <p class="mt-[8px]"> -->
        <!--          1.公司入款賬號不定時更換，每次付款之前請認真核對賬號再付款，避免造成不必要的損失； -->
        <!--        </p> -->
        <p class="mt-[8px]">
          1.完成轉賬後請聯繫在線客服提供用戶名幫你確認是否到賬；
        </p>
        <p class="mt-[8px]">
          2.請如實填寫大概存入時間；
        </p>
        <!--        <p class="mt-[8px]"> -->
        <!--          3.請勿存入非整數克数（如存1000.32），以便財務查收； -->
        <!--        </p> -->
        <p class="mt-[8px]">
          3.轉賬完成後請保留單據為核對證明
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.deposit-sub-page {
  min-height: 100%;
  background: #FFF7F0;
}

.amount-active {
  background: #fff !important;
  border: 1px solid #FF6600;
  color: #FF6600;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF6600 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }

  .van-cell {
    padding: 16px 0px;
    background: transparent;
  }

  .van-field__label {
    width: auto;
  }

  .app-money {
    .van-field__label {
      label {
        font-weight: 500;
        font-size: 18px;
        color: #222;
      }
    }

    .van-field__value {
      input {
        font-size: 18px;
        font-weight: 500;
        color: #222;
      }

      input::placeholder {
        font-size: 14px;
      }
    }
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
