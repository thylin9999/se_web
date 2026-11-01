<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import { formatMoney1, formatToNumber } from '~/utils/tools'

const amountList = ['500', '5000', '10000', '20000', '50000', '100000', '200000', '500000']
const common = useCommonStore()
const { toNewWindow } = useNewWindow()

const router = useRouter()
const state = reactive({
  currentAmount: '',
  money: '',
  name: '',
  isNext: false,
})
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
    showFailToast('請輸入充值金額')
    return
  }

  if (!isPositiveInteger.test(state.money)) {
    showFailToast('請輸入正整數')
  }
  else if (
    !(
      +common.config.depost_min <= +state.money
      && +state.money <= +common.config.depost_max
      && +state.money > 0
    )
  ) {
    showFailToast(
      `單筆入金範圍：${common.config.depost_min} - ${common.config.depost_max}`,
    )
  }
  else {
    state.isNext = true
  }
}

function toPage() {
  toNewWindow(common.config.kefu_link)
}
async function onSubmit() {
  const res = await userRecharge({
    name: state.name,
    money: state.money,
    style: 3,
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
      <NavBar title="香港帳戶存入" />
      <div class="deposit-form-hero__copy">
        <p>Deposit</p>
        <h2>香港帳戶存入</h2>
        <span>港幣入金 · 單筆限額 {{ formatMoney1(common.config.depost_min) }} - {{ formatMoney1(common.config.depost_max) }}</span>
      </div>
    </div>

    <div class="deposit-form-sheet">
      <van-form @submit="onSubmit">
        <template v-if="!state.isNext">
          <section class="deposit-card">
            <p class="deposit-card__kicker">
              Amount
            </p>
            <h3>存款金額</h3>
            <van-field
              v-model="state.money"
              :formatter="formatter"
              format-trigger="onChange"
              class="app-money"
              name="money"
              placeholder="請輸入存款金額"
              :rules="[
                { required: true, message: '請輸入存款金額' },
                {
                  validator: (value) => {
                    const val = formatToNumber(value)
                    return isPositiveNumber.test(val)
                  },
                  message: '請輸入正整數',
                },
                {
                  validator: (value) => {
                    const val = formatToNumber(value)
                    return (
                      +common.config.depost_min <= +val
                      && +val <= +common.config.depost_max
                      && +val > 0
                    )
                  },
                  message: `單筆入金範圍：${formatMoney1(common.config.depost_min)} - ${formatMoney1(common.config.depost_max)}`,
                }]"
              @update:model-value="(value:any) => {
                state.currentAmount = value.replace(/\D/g, '')
              }"
            />
            <p class="deposit-limit">
              單筆限額
              <em>{{ formatMoney1(common.config.depost_min) }} - {{ formatMoney1(common.config.depost_max) }}</em>
            </p>
          </section>

          <section class="deposit-card">
            <p class="deposit-card__kicker">
              Quick
            </p>
            <h3>選擇金額</h3>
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

          <div v-if="state.money" class="rate-box">
            <p>
              入金金額：{{ state.money }} HKD ≈
              <strong>{{
                `${(
                  Number(formatToNumber(state.money)) * Number(common.config.xgcard_rate)
                ).toFixed(4)}`
              }} CNY</strong>
            </p>
            <p>參考匯率 1 HKD ≈ {{ common.config.xgcard_rate }} CNY</p>
          </div>

          <van-button class="deposit-submit" native-type="submit" round block @click="toNext">
            確認存入
          </van-button>
        </template>

        <template v-else>
          <section class="deposit-card">
            <p class="deposit-card__kicker">
              Payee
            </p>
            <h3>收款信息</h3>
            <div class="payee-list" @click="toPage">
              <van-field name="card_name" label="收款銀行" required placeholder="請聯繫在線客服獲取收款銀行" :rules="[{ message: '請輸入收款銀行' }]" />
              <van-field name="card_name" label="收款戶名" required placeholder="請聯繫在線客服獲取收款戶名" :rules="[{ message: '請輸入收款戶名' }]" />
              <van-field name="card_name" label="收款賬號" required placeholder="請聯繫在線客服獲取收款賬號" :rules="[{ message: '請輸入收款賬號' }]" />
            </div>
          </section>

          <section class="deposit-card">
            <p class="deposit-card__kicker">
              Summary
            </p>
            <h3>存款人信息</h3>
            <div class="info-rows">
              <div>
                <span>存款金額</span>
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
        <p>1. 公司入款賬號不定時更換，每次付款之前請認真核對賬號再付款，避免造成不必要的損失；</p>
        <p>2. 完成轉賬後請聯繫在線客服提供用戶名幫你確認是否到賬；</p>
        <p>3. 請如實填寫大概存入時間；</p>
        <p>4. 請勿存入非整數金額（如存1000.32），以便財務查收；</p>
        <p>5. 轉賬完成後請保留單據為核對證明</p>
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
