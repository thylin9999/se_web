<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import balance from '../balance.vue'
const { t } = useI18n()

const props = defineProps({
  wallet_id: String,
})

const { fetchGetUserBalance } = useGlobalData()
const time = ref()
const common = useCommonStore()
const user = useUserStore()
const state = reactive({
  money: '',
  formatMoney: '',
  trade_password: '',
  passwordStatus: false,
})

async function getBalance() {
  time.value = setInterval(() => {
    fetchGetUserBalance()
  }, 3000)
}

function handleMoney() {
  state.money = formatToNumber(state.formatMoney)
}

async function onSubmit(values: any) {
  state.money = formatToNumber(state.formatMoney)
  if (!user.userInfo.balance) {
    showFailToast(t('withdraw.insufficient'))
    return
  }

  const res = await userWithdraw({
    style: 2,
    money: state.money,
    trade_password: values.trade_password,
    wallet_id: props.wallet_id,
  })
  if (res.code === 200) {
    state.money = ''
    state.formatMoney = ''
    state.trade_password = ''
    showSuccessToast(res.msg)
  }
}

onMounted(() => {
  getBalance()
})
onUnmounted(() => {
  clearInterval(time.value)
})

function formatter(value: string) {
  return formatMoney1(value)
}
</script>

<template>
  <div class="withdraw-form w-full">
    <balance />
    <div class="form-body">
      <section class="form-card">
        <h2 class="form-title">
          {{ t('common.amount') }}
        </h2>
        <van-form @submit="onSubmit">
          <van-field
            v-model="state.formatMoney"
            :formatter="formatter"
            format-trigger="onChange"
            class="field-box app-money"
            name="money"
            label="￥"
            :placeholder="t('withdraw.amount')"
            :rules="[
              { required: true, message: t('withdraw.amount') },
              {
                validator: (value) => {
                  const val = formatToNumber(value)
                  return isPositiveNumber.test(val)
                },
                message: t('common.pleasePositiveInt'),
              },
              {
                validator: (value) => {
                  const val = formatToNumber(value)
                  return (
                    +common.config.withdraw_min <= +val
                    && +val <= +common.config.withdraw_max
                  );
                },
                message: t('withdraw.range', { min: formatMoney1(common.config.withdraw_min), max: formatMoney1(common.config.withdraw_max) }),
              },
            ]"
            @change="handleMoney"
          />
          <div class="range-tip">
            <span class="range-tip__label">{{ t('withdraw.rangeLabel') }} </span>
            <span class="range-tip__value">{{ formatMoney1(common.config.withdraw_min) }} - {{ formatMoney1(common.config.withdraw_max) }}</span>
          </div>

          <h2 class="form-title mt-[18px]">
            {{ t('my.tradePassword') }}
          </h2>
          <van-field
            v-model="state.trade_password"
            name="trade_password"
            class="field-box"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'"
            :placeholder="t('withdraw.pleasePwd')"
            maxlength="6"
            :rules="[
              { required: true, message: t('withdraw.pleasePwd') },
              { pattern: /^\d{6}$/, message: t('withdraw.pwdRule') },
            ]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />

          <div v-if="state.money" class="rate-tip">
            <p>
              {{ t('withdraw.estArrive') }}
              <span class="rate-tip__highlight">{{
                formatAmount(`${(Number(state.money) / Number(common.config.usdt_rate)).toFixed(4)}`, 4)
              }}</span>
              USDT
            </p>
            <p>{{ t('deposit.goldPriceUsdt', { price: common.config.usdt_rate }) }}</p>
          </div>

          <div class="action-wrap">
            <van-button class="submit-btn" round block native-type="submit">
              {{ t('common.submit') }}
            </van-button>
          </div>
        </van-form>
      </section>

      <div class="footer-tip">
        <p>{{ t('deposit.warmTip') }}</p>
        <p class="mt-[8px]">
          {{ t('withdraw.tip1') }}
        </p>
        <p class="mt-[8px]">
          {{ t('withdraw.tip2') }}
          <a
            :href="common.config.kefu_link"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-tip__link"
          >{{ t('common.onlineService') }}</a>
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
  box-shadow: 0 2px 12px rgba(255, 102, 0, 0.05);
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
    color: #E07A3A;
  }
}

.rate-tip {
  margin-top: 12px;
  font-size: 13px;
  line-height: 1.6;
  color: #999;

  &__highlight {
    color: #E07A3A;
  }
}

.action-wrap {
  margin-top: 28px;
}

.submit-btn {
  height: 46px;
  border: none;
  background: linear-gradient(135deg, #FFB380 0%, #FF9955 100%);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 4px 14px rgba(255, 136, 68, 0.22);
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

  .van-field__right-icon i {
    font-size: 20px;
  }
}
</style>
