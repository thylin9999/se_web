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
    showFailToast('余额不足')
    return
  }

  const res = await userWithdraw({
    style: 3,
    money: state.money,
    trade_password: values.trade_password,
    card_id: props.card_id,
  })
  if (res.code === 200)
    state.money = ''
    state.formatMoney = ''
    state.trade_password = ''
    showSuccessToast(res.msg)
}
</script>

<template>
  <div class="w-full">
    <balance />
    <div class="w-full p-[20px]">
      <h2 class="mb-[10px] text-md">
        赎回金额
      </h2>
      <van-form @submit="onSubmit">
        <van-field
          v-model="state.formatMoney" :formatter="formatter" format-trigger="onChange" class="app-money"
          name="amount" label="￥" placeholder="请填写赎回金额" :rules="[
            { required: true, message: '请填写赎回金额' },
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
              message: `单笔赎回范围：${formatMoney1(common.config.withdraw_min)} - ${formatMoney1(common.config.withdraw_max)}`,
            }]" @change="handleMoney"
        />
        <div class="w-full flex-start-center py-[10px] text-sm">
          <span class="text-assist7">单笔赎回范围 </span>
          <span class="text-primary">{{ formatMoney1(common.config.withdraw_min) }} - {{
            formatMoney1(common.config.withdraw_max) }}</span>
        </div>
        <div class="mt-[10px] w-full border-b-solid border-light">
          <van-field
            v-model="state.trade_password" name="trade_password"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" label="交易密码" placeholder="请输入交易密码" maxlength="6" :rules="[
              { required: true, message: '请输入交易密码' },
              { pattern: /^\d{6}$/, message: '请输入6位数字交易密码' },
            ]" @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </div>
        <div v-if="state.money" class="my-[14px] w-full text-assist5">
          <p class="mb-[4px]">
            预计到账：
            <span class="text-primary">{{
                formatAmount(`${(Number(state.money) / Number(common.config.xgcard_rate)).toFixed(4)}`, 4)
              }}</span>
            HKD
          </p>
          <p>参考汇率为1HKD ≈ {{ `${common.config.xgcard_rate}` }}CNY</p>
        </div>
        <div class="mt-[30px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block color="#ff5500" type="primary" class="!text-[15px]" native-type="submit">
              提交
            </van-button>
          </div>
        </div>
      </van-form>
      <div class="light-[16px] mt-[40px] w-full lh-[18px] text-assist8">
        <p>温馨提醒</p>
        <p class="lh-[24px]">
          1.每日赎回不受时间，额度，次数的限制
        </p>
        <p class="lh-[24px]">
          2.赎回过程中如果出现什么问题，请接收联系
          <a
            href="http://" target="_blank" rel="noopener noreferrer"
            class="font-600 text-[#333] decoration-underline"
          >在线客服</a>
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
}
</style>
