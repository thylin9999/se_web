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

async function onSubmit(values: any) {
  state.money = formatToNumber(state.formatMoney)
  if (!user.userInfo.balance) {
    showFailToast('余额不足')
    return
  }

  const res = await userWithdraw({
    style: 1,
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
        払い戻し金額
      </h2>
      <van-form @submit="onSubmit">
        <van-field
          v-model="state.formatMoney" :formatter="formatter" format-trigger="onChange" class="app-money"
          name="amount" label="￥" placeholder="払い戻し金額を入力してください" :rules="[
            { required: true, message: '払い戻し金額を入力してください' },
            {
              validator: (value) => {
                const val = formatToNumber(value)
                return isPositiveNumber.test(val)
              },
              message: '正の整数を入力してください',
            },
            {
              validator: (value) => {
                const val = formatToNumber(value)
                return (
                  +common.config.withdraw_min <= +val && +val <= +common.config.withdraw_max
                );
              },
              message: `一度の払い戻し範囲：${formatMoney1(common.config.withdraw_min)} - ${formatMoney1(common.config.withdraw_max)}`,
            }]"
        />
        <div class="w-full flex-start-center py-[10px] text-sm">
          <span class="text-assist7">一度の払い戻し範囲：</span>
          <span class="text-[#222]">{{ formatMoney1(common.config.withdraw_min) }} - {{
              formatMoney1(common.config.withdraw_max) }}</span>
        </div>
        <div class="mt-[10px] w-full border-b-solid border-light">
          <!-- <van-field v-model="state.trade_password" name="name" label="交易密码" placeholder="请填写交易密码" maxlength="6"
            :rules="[{ required: true, message: '请填写交易密码' }, { pattern: /^\d{6}$/, message: '请填写6位数字交易密码' }]" /> -->

          <van-field
            v-model="state.trade_password" name="trade_password"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" label="取引パスワード" placeholder="取引パスワードを入力してください" maxlength="6" :rules="[
              { required: true, message: '取引パスワードを入力してください' },
              { pattern: /^\d{6}$/, message: '6桁の数字取引パスワードを入力してください' },
            ]" @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </div>

        <div class="mt-[30px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block color="#FF5500" class="!text-[15px]" native-type="submit">
              提出
            </van-button>
          </div>
        </div>
      </van-form>
      <div class="light-[16px] mt-[40px] w-full lh-[18px] text-assist8">
        <p>お知らせ</p>
        <p class="lh-[24px]">
          1.毎日の払い戻しには時間、金額、回数の制限はありません
        </p>
        <p class="lh-[24px]">
          2.払い戻し中に問題が発生した場合、
          <a
            href="http://" target="_blank" rel="noopener noreferrer"
            class="font-600 text-[#333] decoration-underline"
          >オンラインカスタマーサービス</a>
          にお早めにお問い合わせください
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
