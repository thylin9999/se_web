<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import balance from '../balance.vue'

const props = defineProps({
  card_id: String,
})
const common = useCommonStore()
const user = useUserStore()

const state = reactive({
  money: '',
  formatMoney: '',
  trade_password: '',
  passwordStatus: false,
})

function formatter(value: string) {
  return formatMoney1(value)
}

function handleMoney() {
  state.money = formatToNumber(state.formatMoney)
}

async function onSubmit(values: any) {
  state.money = formatToNumber(state.formatMoney)
  if (!user.userInfo.balance) {
    showFailToast('餘額不足')
    return
  }

  const res = await userWithdraw({
    style: 3,
    money: state.money,
    trade_password: values.trade_password,
    card_id: props.card_id,
  })
  if (res.code === 200) {
    state.money = ''
    state.formatMoney = ''
    state.trade_password = ''
    showSuccessToast(res.msg)
  }
}
</script>

<template>
  <div class="withdraw-form w-full">
    <balance />
    <div class="form-body">
      <section class="form-card">
        <h2 class="form-title">
          金額
        </h2>
        <van-form @submit="onSubmit">
          <van-field
            v-model="state.formatMoney"
            :formatter="formatter"
            format-trigger="onChange"
            class="field-box app-money"
            name="amount"
            label="￥"
            placeholder="請填寫贖回金額"
            :rules="[
              { required: true, message: '請填寫贖回金額' },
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
                    +common.config.withdraw_min <= +val && +val <= +common.config.withdraw_max
                  );
                },
                message: `單筆出金範圍：${formatMoney1(common.config.withdraw_min)} - ${formatMoney1(common.config.withdraw_max)}`,
              }]"
            @change="handleMoney"
          />
          <div class="range-tip">
            <span class="range-tip__label">單筆出金範圍 </span>
            <span class="range-tip__value">{{ formatMoney1(common.config.withdraw_min) }} - {{ formatMoney1(common.config.withdraw_max) }}</span>
          </div>

          <h2 class="form-title mt-[18px]">
            支付密碼
          </h2>
          <van-field
            v-model="state.trade_password"
            name="trade_password"
            class="field-box"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'"
            placeholder="請輸入支付密碼"
            maxlength="6"
            :rules="[
              { required: true, message: '請輸入支付密碼' },
              { pattern: /^\d{6}$/, message: '請輸入6為數字支付密碼' },
            ]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />

          <div v-if="state.money" class="rate-tip">
            <p>
              預計到賬：
              <span class="rate-tip__highlight">{{
                formatAmount(`${(Number(state.money) / Number(common.config.xgcard_rate)).toFixed(4)}`, 4)
              }}</span>
              HKD
            </p>
            <p>參考匯率為 1 HKD ≈ {{ `${common.config.xgcard_rate}` }} CNY</p>
          </div>

          <div class="action-wrap">
            <van-button class="submit-btn" round block native-type="submit">
              提交
            </van-button>
          </div>
        </van-form>
      </section>

      <div class="footer-tip">
        <p>溫馨提醒</p>
        <p class="mt-[8px]">
          1.每日贖回不受時間，額度，次數的限制
        </p>
        <p class="mt-[8px]">
          2.贖回過程中如果出現什麼問題，請及時聯繫
          <a
            :href="common.config.kefu_link"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-tip__link"
          >在線客服</a>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.withdraw-form {
  padding-bottom: 24px;
}

.form-body {
  padding: 16px;
}

.form-card {
  padding: 16px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(0, 48, 135, 0.05);
}

.form-title {
  margin-bottom: 12px;
  font-size: 15px;
  font-weight: 600;
  color: #444;
}

.range-tip {
  margin-top: 10px;
  font-size: 13px;

  &__label {
    color: #999;
  }

  &__value {
    color: #003087;
    font-weight: 700;
  }
}

.rate-tip {
  margin-top: 12px;
  font-size: 13px;
  line-height: 1.6;
  color: #999;

  &__highlight {
    color: #003087;
    font-weight: 700;
  }
}

.action-wrap {
  margin-top: 28px;
}

.submit-btn {
  height: 46px;
  border: none;
  background: #FFC20E;
  color: #003087;
  font-size: 16px;
  font-weight: 700;
  box-shadow: 0 4px 14px rgba(255, 194, 14, 0.28);
}

.footer-tip {
  margin-top: 24px;
  font-size: 13px;
  line-height: 1.6;
  color: #999;

  &__link {
    color: #666;
    text-decoration: underline;
  }
}

:deep() {
  .field-box {
    padding: 0;
    background: #FAFAFA;
    border: 1px solid #EEE;
    border-radius: 10px;

    .van-field__body {
      padding: 12px 14px;
    }

    .van-cell:after {
      display: none;
    }

    .van-field__label {
      width: auto;
      color: #333;
      font-weight: 600;
    }

    input {
      font-size: 15px;
      color: #333;
    }

    input::placeholder {
      color: #BBB;
    }
  }

  .app-money {
    .van-field__label label {
      font-size: 18px;
      font-weight: 600;
      color: #333;
    }
  }
}
</style>
