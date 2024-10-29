<script setup lang="ts">
import { showSuccessToast } from 'vant'

const router = useRouter()
const user = useUserStore()
const state = reactive({
  card_name: user.userInfo.real_name,
  card_number: '',
  start_bank: '',
  email: '',
  // province: '',
  // city: '',
  // branch_name: '',
  trade_password: '',
  passwordStatus: false,
})

function toPage(path: string) {
  router.push(path)
}
async function onSubmit(values: any) {
  console.log('submit', values)
  const res = await addCard({
    card_name: values.card_name,
    card_number: values.card_number,
    start_bank: values.start_bank,
    email: values.email,
    // province: values.province,
    // city: values.city,
    // branch_name: values.branch_name,
    trade_password: values.trade_password,
    type: 2,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    toPage('/my/userCenter/payCard?id=0')
  }
}
</script>

<template>
  <div class="h-full w-full">
    <NavBar title="添加香港帳戶" />
    <div class="w-full bg-white p-[15px]">
      <van-form label-width="100" @submit="onSubmit">
        <van-cell-group>
          <van-field
            v-model="state.card_name" name="card_name" label="賬戶姓名" required placeholder="請輸入賬戶姓名"
            :rules="[{ required: true, message: '請輸入賬戶姓名' }]"
          />
          <van-field
            v-model="state.card_number" name="card_number" label="賬戶號碼" required placeholder="請輸入賬戶號碼"
            :rules="[{ required: true, message: '請輸入賬戶號碼' }]"
          />
          <van-field
            v-model="state.start_bank" name="start_bank" label="銀行名稱" required placeholder="請輸入銀行名稱"
            :rules="[{ required: true, message: '請輸入銀行名稱' }]"
          />
          <van-field
            v-model="state.email" name="email" label="轉數快" placeholder="請輸入轉數快"
            :rules="[{ required: false, message: '請輸入轉數快' }]"
          />
          <!--          <van-field v-model="state.province" name="province" label="開戶省份" placeholder="請輸入開戶省份" /> -->
          <!--          <van-field v-model="state.city" name="city" label="開戶城市" placeholder="請輸入開戶城市" /> -->
          <!--          <van-field v-model="state.branch_name" name="branch_name" label="支行名稱" placeholder="如:湖北武漢市工商銀行某某支行" /> -->
          <van-field
            v-model="state.trade_password" :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" name="trade_password" label="交易密碼" required
            placeholder="請填寫交易密碼" maxlength="6"
            :rules="[{ required: true, message: '請填寫交易密碼' }, { pattern: /^\d{6}$/, message: '請填寫6位數字交易密碼' }]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </van-cell-group>
        <div class="mt-[20px] w-full flex-center">
          <div class="w-[300px]">
            <van-button color="#FB5D5D" round block class="!text-[15px]" native-type="submit">
              提交
            </van-button>
          </div>
        </div>
      </van-form>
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

<route lang="yaml">
meta:
  layout: user
</route>
