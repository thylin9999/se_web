<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import { formatMoney1, formatToNumber } from '~/utils/tools'

const amountList = ['500', '5000', '10000', '20000', '50000', '100000', '200000', '500000']
const { toNewWindow } = useNewWindow()
const common = useCommonStore()
const router = useRouter()
const state = reactive({
  currentAmount: '',
  money: '',
  formatMoney: '',
  name: '',
  isNext: false,
  usaMoney: '',
  usaName: '',
  ifUsaAccount: false,
})
function initAccount() {
  const route = useRoute()
  state.ifUsaAccount = route.query.type === 'usaAccount'
  state.usaMoney = route.query.money as string
  state.usaName = route.query.name as string
  if (state.ifUsaAccount)
    state.isNext = true
}
initAccount()
function handleAmount(val: string) {
  state.currentAmount = val
  state.formatMoney = val
}
function toNext() {
  state.money = formatToNumber(state.formatMoney)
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
    name: state.ifUsaAccount ? state.usaName : state.name,
    money: state.ifUsaAccount ? state.usaMoney : state.money,
    style: state.ifUsaAccount ? 2 : 1,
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
      <NavBar :title="state.ifUsaAccount ? '美元帳戶存入' : '中國銀聯存入'" />
      <div class="deposit-form-hero__copy">
        <p>Deposit</p>
        <h2>{{ state.ifUsaAccount ? '美元帳戶存入' : '中國銀聯存入' }}</h2>
        <span>單筆限額 ¥{{ formatMoney1(common.config.depost_min) }} - ¥{{ formatMoney1(common.config.depost_max) }}</span>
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
              v-model="state.formatMoney"
              :formatter="formatter"
              format-trigger="onChange"
              class="app-money"
              name="money"
              label="¥"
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
              <em>¥{{ formatMoney1(common.config.depost_min) }} - ¥{{ formatMoney1(common.config.depost_max) }}</em>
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

          <van-button class="deposit-submit" round block native-type="submit" @click="toNext">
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
              <van-field
                v-if="!state.ifUsaAccount"
                name="card_name"
                label="開戶支行"
                required
                placeholder="請聯繫在線客服獲取開戶支行"
                :rules="[{ message: '請輸入開戶支行' }]"
              />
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
                <span>{{ state.ifUsaAccount ? state.usaMoney : state.money }}</span>
              </div>
              <div>
                <span>存款人姓名</span>
                <span>{{ state.ifUsaAccount ? state.usaName : state.name }}</span>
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
        <p>3. 請如實填寫大概入金時間；</p>
        <p v-if="state.ifUsaAccount">
          4. 轉賬完成後請保留單據為核對證明
        </p>
        <template v-else>
          <p>4. 請勿存入非整數金額（如存1000.32），以便財務查收；</p>
          <p>5. 轉賬完成後請保留單據為核對證明</p>
        </template>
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
