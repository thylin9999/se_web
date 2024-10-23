<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import TotalBalance from '~/pages/trade/TotalBalance.vue';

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
    showFailToast('餘額不足')
    return
  }

  const res = await userWithdraw({
    style: 2,
    money: state.money,
    trade_password: values.trade_password,
    wallet_id: props.wallet_id,
  })
  if (res.code === 200)
    state.money = '',
    state.formatMoney = '',
    state.trade_password = '',
    showSuccessToast(res.msg)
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
  <div class="w-full">
    <div class="bg-primary pt-[20px] pb-[40px]">
      <TotalBalance />
    </div>
    <div class="w-full p-[20px]">
      <h2 class="mb-[10px] text-md">
        贖回金額
      </h2>
      <van-form @submit="onSubmit">
        <van-field
          v-model="state.formatMoney" :formatter="formatter" format-trigger="onChange" class="app-money"
          name="money" label="￥" placeholder="請填寫贖回金額" :rules="[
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
                  +common.config.withdraw_min <= +val
                  && +val <= +common.config.withdraw_max
                );
              },
              message: `單筆贖回範圍：${formatMoney1(common.config.withdraw_min)} - ${formatMoney1(common.config.withdraw_max)}`,
            },
          ]" @change="handleMoney"
        />
        <div class="w-full flex-start-center py-[10px] text-sm">
          <span class="text-assist7">單筆贖回範圍 </span>
          <span class="text-primary">{{ formatMoney1(common.config.withdraw_min) }} -
            {{ formatMoney1(common.config.withdraw_max) }}</span>
        </div>
        <div class="mt-[10px] w-full border-b-solid border-light">
          <van-field
            v-model="state.trade_password" name="trade_password"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" label="交易密碼" placeholder="請輸入交易密碼" maxlength="6" :rules="[
              { required: true, message: '請輸入交易密碼' },
              { pattern: /^\d{6}$/, message: '請輸入6為數字交易密碼' },
            ]" @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </div>
        <div v-if="state.money" class="my-[14px] w-full text-assist5">
          <p class="mb-[4px]">
            預計到賬：
            <span class="text-primary">{{
              formatAmount(`${(Number(state.money) / Number(common.config.usdt_rate)).toFixed(4)}`, 4)
            }}</span>
            USDT
          </p>
          <p>參考匯率為1USDT ≈ {{ `${common.config.usdt_rate}` }}CNY</p>
        </div>

        <div class="mt-[30px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block color="#FF0000" class="!text-[15px]" native-type="submit">
              提交
            </van-button>
          </div>
        </div>
      </van-form>
      <div class="light-[16px] mt-[40px] w-full lh-[18px] text-assist8">
        <p>溫馨提醒</p>
        <p class="mt-[8px]">
          1.每日贖回不受時間，額度，次數的限制
        </p>
        <p class="mt-[8px]">
          2.贖回過程中如果出現什麼問題，請及時聯繫
          <a
            :href="common.config.kefu_link" target="_blank" rel="noopener noreferrer"
            class="font-600 text-[#333] decoration-underline"
          >在線客服</a>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep() {
  .van-cell {
    padding: 16px 0px;
  }

  .van-field__label {
    width: auto;
  }

  .van-field__right-icon {
    i {
      font-size: 20px;
    }
  }
}
</style>
