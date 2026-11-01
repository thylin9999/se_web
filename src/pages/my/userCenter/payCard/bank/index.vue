<script setup lang="ts">
import { showSuccessToast } from 'vant'

const router = useRouter()
const user = useUserStore()
const state = reactive({
  card_name: user.userInfo.real_name,
  card_number: '',
  start_bank: '',
  province: '',
  city: '',
  branch_name: '',
  trade_password: '',
  passwordStatus: false,
})

function toPage(path: string) {
  router.push(path)
}
async function onSubmit(values: any) {
  const res = await addCard({
    card_name: values.card_name,
    card_number: values.card_number,
    start_bank: values.start_bank,
    province: values.province,
    city: values.city,
    branch_name: values.branch_name,
    trade_password: values.trade_password,
    type: 1,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    toPage('/my/userCenter/payCard?id=0')
  }
}
</script>

<template>
  <div class="add-page h-full w-full">
    <NavBar title="添加中國銀聯" />
    <div class="w-full p-[15px]">
      <van-form label-width="70" @submit="onSubmit">
        <van-cell-group class="form-group">
          <van-field
            v-model="state.card_name" name="card_name" label="姓名" required placeholder="請輸入持卡人姓名"
            :rules="[{ required: true, message: '請輸入持卡人姓名' }]"
          />
          <van-field
            v-model="state.card_number" name="card_number" label="卡號" required placeholder="請輸入中國銀聯號"
            :rules="[{ required: true, message: '請輸入中國銀聯號' }]"
          />
          <van-field
            v-model="state.start_bank" name="start_bank" label="開戶行" required placeholder="請輸入開戶銀行"
            :rules="[{ required: true, message: '請輸入開戶銀行' }]"
          />
          <van-field v-model="state.province" name="province" label="開戶省份" placeholder="請輸入開戶省份" />
          <van-field v-model="state.city" name="city" label="開戶城市" placeholder="請輸入開戶城市" />
          <van-field v-model="state.branch_name" name="branch_name" label="支行名稱" placeholder="如:湖北武漢市工商銀行某某支行" />
          <van-field
            v-model="state.trade_password" :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" name="trade_password" label="支付密碼" required
            placeholder="請填寫支付密碼" maxlength="6"
            :rules="[{ required: true, message: '請填寫支付密碼' }, { pattern: /^\d{6}$/, message: '請填寫6位數字支付密碼' }]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </van-cell-group>
        <div class="mt-[20px] w-full flex-center">
          <div class="w-[300px]">
            <van-button type="primary" round block class="!text-[15px]" native-type="submit">
              提交
            </van-button>
          </div>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.add-page {
  min-height: 100%;
  background: #F6F4EE;
}

.form-group {
  overflow: hidden;
  border-radius: 12px;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #003087 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }

  .van-cell {
    padding: 16px 12px;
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
