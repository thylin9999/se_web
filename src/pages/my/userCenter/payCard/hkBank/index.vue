<script setup lang="ts">
import { showSuccessToast } from 'vant'
const { t } = useI18n()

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
  <div class="add-page h-full w-full">
    <NavBar :title="t('my.addHk')" />
    <div class="w-full p-[15px]">
      <van-form label-width="100" @submit="onSubmit">
        <van-cell-group class="form-group">
          <van-field
            v-model="state.card_name" name="card_name" :label="t('my.accountName')" required :placeholder="t('my.pleaseAccountName')"
            :rules="[{ required: true, message: t('my.pleaseAccountName') }]"
          />
          <van-field
            v-model="state.card_number" name="card_number" :label="t('my.accountNo')" required :placeholder="t('my.pleaseAccountNo')"
            :rules="[{ required: true, message: t('my.pleaseAccountNo') }]"
          />
          <van-field
            v-model="state.start_bank" name="start_bank" :label="t('my.bankName')" required :placeholder="t('my.pleaseBankName')"
            :rules="[{ required: true, message: t('my.pleaseBankName') }]"
          />
          <van-field
            v-model="state.email" name="email" :label="t('my.fps')" :placeholder="t('my.pleaseFps')"
            :rules="[{ required: false, message: t('my.pleaseFps') }]"
          />
          <van-field
            v-model="state.trade_password" :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" name="trade_password" :label="t('my.tradePassword')" required
            :placeholder="t('my.pleaseTradePwd')" maxlength="6"
            :rules="[{ required: true, message: t('my.pleaseTradePwd') }, { pattern: /^\d{6}$/, message: t('my.tradePwdRule') }]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </van-cell-group>
        <div class="mt-[20px] w-full flex-center">
          <div class="w-[300px]">
            <van-button type="primary" round block class="!text-[15px]" native-type="submit">
              {{ t('common.submit') }}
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
  background: #FFF7F0;
}

.form-group {
  overflow: hidden;
  border-radius: 12px;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF6600 !important;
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
