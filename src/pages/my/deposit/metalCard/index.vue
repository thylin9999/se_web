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

function toPage() {
  toNewWindow(common.config.kefu_link)
}
async function onSubmit() {
  if (!validateCnyRange())
    return
  const res = await userRecharge({
    name: state.name,
    money: formatToNumber(state.money),
    style: 4,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    await router.push({ path: '/my/rechargeRecord' })
  }
}

function formatter(value: string) {
  return formatMoney1(value)
}
</script>

<template>
  <div class="deposit-form-page">
    <div class="deposit-form-hero">
      <NavBar title="貴金屬存入" />
      <div class="deposit-form-hero__copy">
        <p>Deposit</p>
        <h2>貴金屬存入</h2>
        <span>按克數折算人民幣 · 單筆限額 ¥{{ formatMoney1(common.config.depost_min) }} - ¥{{ formatMoney1(common.config.depost_max) }}</span>
      </div>
    </div>

    <div class="deposit-form-sheet">
      <van-form @submit="onSubmit">
        <template v-if="!state.isNext">
          <section class="deposit-card">
            <p class="deposit-card__kicker">
              Amount
            </p>
            <h3>存入克數</h3>
            <van-field
              v-model="state.money"
              :formatter="formatter"
              format-trigger="onChange"
              class="app-money"
              name="money"
              placeholder="請輸入存款克數"
              :rules="[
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
            <p class="deposit-limit">
              單筆限額（CNY）
              <em>¥{{ formatMoney1(common.config.depost_min) }} - ¥{{ formatMoney1(common.config.depost_max) }}</em>
            </p>
          </section>

          <section class="deposit-card">
            <p class="deposit-card__kicker">
              Quick
            </p>
            <h3>選擇克數</h3>
            <div class="amount-grid">
              <button
                v-for="item in amountList"
                :key="item"
                type="button"
                class="amount-chip"
                :class="{ 'amount-chip--active': state.currentAmount === item }"
                @click="handleAmount(item)"
              >
                {{ formatMoney1(item) }}
              </button>
            </div>
          </section>

          <section class="deposit-card">
            <p class="deposit-card__kicker">
              Payer
            </p>
            <h3>存款人姓名</h3>
            <van-field
              v-model="state.name"
              name="name"
              placeholder="請填寫存款人姓名"
              :rules="[{ required: true, message: '請填寫存款人姓名' }]"
            />
          </section>

          <div v-if="state.money && goldPrice" class="rate-box">
            <p>
              存入克數：{{ formatToNumber(state.money) }}g ≈
              <strong>{{ cnyAmount.toFixed(4) }} CNY</strong>
            </p>
            <p>參考匯率 1g ≈ {{ goldPrice }} CNY</p>
          </div>
          <div v-else-if="state.money && !goldPrice" class="rate-box">
            <strong>金價未配置，請聯繫客服</strong>
          </div>

          <van-button class="deposit-submit" native-type="submit" round block @click="toNext">
            確認存入
          </van-button>
        </template>

        <template v-else>
          <section class="deposit-card" @click="toPage">
            <p class="deposit-card__kicker">
              Summary
            </p>
            <h3>存款人信息</h3>
            <div class="info-rows">
              <div>
                <span>存入克數</span>
                <span>{{ state.money }}</span>
              </div>
              <div>
                <span>存款人姓名</span>
                <span>{{ state.name }}</span>
              </div>
            </div>
          </section>

          <van-button class="deposit-submit" round block native-type="submit">
            請完成支付後提交訂單
          </van-button>
        </template>
      </van-form>

      <div class="deposit-tips">
        <h4>溫馨提醒</h4>
        <p><em>為確保您的款項及時到賬，</em>請您留意以下內容</p>
        <p>1. 完成轉賬後請聯繫在線客服提供用戶名幫你確認是否到賬；</p>
        <p>2. 請如實填寫大概存入時間；</p>
        <p>3. 轉賬完成後請保留單據為核對證明</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import '../deposit-form.scss';
</style>

<route lang="yaml">
meta:
  layout: user
</route>
