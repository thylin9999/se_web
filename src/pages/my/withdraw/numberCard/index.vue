<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import balance from '../balance.vue'

const props = defineProps({
  wallet_id: String,
})

const { fetchGetUserBalance } = useGlobalData()
const time = ref()
const common = useCommonStore()
const user = useUserStore()
const state = reactive({
  money: '',
  trade_password: '',
  passwordStatus: false,
})

async function getBalance() {
  time.value = setInterval(() => {
    fetchGetUserBalance()
  }, 3000)
}

async function onSubmit(values: any) {
  if (!user.userInfo.balance) {
    showFailToast('餘額不足')
    return
  }

  const res = await userWithdraw({
    style: 2,
    money: values.money,
    trade_password: values.trade_password,
    wallet_id: props.wallet_id,
  })
  if (res.code === 200)
    showSuccessToast(res.msg)
}

onMounted(() => {
  getBalance()
})
onUnmounted(() => {
  clearInterval(time.value)
})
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
          v-model="state.money" class="app-money" name="money" label="￥" placeholder="请输入赎回金额" :rules="[
            { required: true, message: '请输入赎回金额' },
            { pattern: isPositiveInteger, message: '请输入正整数' },
            {
              validator: (val) => {
                return (
                  +common.config.withdraw_min <= +val
                  && +val <= +common.config.withdraw_max
                );
              },
              message: `单笔赎回范围：${common.config.withdraw_min} - ${common.config.withdraw_max}`,
            },
          ]" @update:model-value="(value: any) => {
            state.money = value.replace(/\D/g, '')
          }"
        />
        <div class="w-full flex-start-center py-[10px] text-sm">
          <span class="text-assist7">单笔赎回范围</span>
          <span class="text-primary">{{ common.config.withdraw_min }} -
            {{ common.config.withdraw_max }}</span>
        </div>
        <div class="mt-[10px] w-full border-b-solid border-light">
          <van-field
            v-model="state.trade_password" name="trade_password"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" label="交易密码" placeholder="请填写交易密码" maxlength="6" :rules="[
              { required: true, message: '请填写交易密码' },
              { pattern: /^\d{6}$/, message: '请填写6位数字交易密码' },
            ]" @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </div>
        <div v-if="state.money" class="my-[14px] w-full text-assist5">
          <p class="mb-[4px]">
            预计到账：
            <span class="text-primary">{{
              (Number(state.money) / Number(common.config.usdt_rate)).toFixed(4)
            }}</span>
            USDT
          </p>
          <p>参考汇率为1USDT ≈ {{ `${common.config.usdt_rate}` }}CNY</p>
        </div>

        <div class="mt-[30px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block color="#FF5500" class="!text-[15px]" native-type="submit">
              提交
            </van-button>
          </div>
        </div>
      </van-form>
      <div class="light-[16px] mt-[40px] w-full lh-[18px] text-assist8">
        <p>温馨提醒</p>
        <p class="mt-[8px]">
          1.每日赎回不受时间，额度，次数的限制
        </p>
        <p class="mt-[8px]">
          2.赎回过程中如果出现什么问题，请及时联系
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
