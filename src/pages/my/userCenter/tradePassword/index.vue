<script setup lang="ts">
import { showSuccessToast } from 'vant'

const { t } = useI18n()
const user = useUserStore()
const router = useRouter()
const { fetchGlobalUserInfo } = useGlobalData()
const state = reactive({
  trade_password: '',
  new_trade_password: '',
  confirm_trade_password: '',
  passwordStatus: false,
  newPasswordStatus: false,
  confirmPasswordStatus: false,
})

function toPage(path: string) {
  router.push(path)
}

async function onSubmit(values: any) {
  if (!user.userInfo.trade_password) {
    const res = await addTradePassword({
      trade_password: values.new_trade_password,
    })
    if (res.code === 200) {
      showSuccessToast(res.msg)
      fetchGlobalUserInfo()
      toPage('/my/userCenter')
    }
  }
  else {
    const res = await updateTradePassword({
      new_trade_password: values.new_trade_password,
      trade_password: values.trade_password,
    })

    if (res.code === 200) {
      showSuccessToast(res.msg)
      fetchGlobalUserInfo()
      toPage('/my/userCenter')
    }
  }
}
</script>

<template>
  <div class="h-full w-full">
    <NavBar :title="t('my.tradePwdManage')" />
    <div class="w-full">
      <van-form @submit="onSubmit">
        <van-cell-group>
          <van-field
            v-if="user.userInfo.trade_password"
            v-model="state.trade_password"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'"
            name="trade_password"
            :label="t('my.oldTradePwd')"
            required
            :placeholder="t('my.pleaseOldTradePwd')"
            maxlength="6"
            :rules="[{ required: true, message: t('my.pleaseOldTradePwd') }, { pattern: /^\d{6}$/, message: t('my.tradePwdRule') }]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
          <van-field
            v-model="state.new_trade_password"
            :right-icon="!state.newPasswordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.newPasswordStatus ? 'password' : 'text'"
            name="new_trade_password"
            :label="t('my.newTradePwd')"
            required
            :placeholder="t('my.pleaseNewTradePwd')"
            maxlength="6"
            :rules="[{ required: true, message: t('my.pleaseNewTradePwd') }, { pattern: /^\d{6}$/, message: t('my.tradePwdRule') }]"
            @click-right-icon="state.newPasswordStatus = !state.newPasswordStatus"
          />
          <van-field
            v-model="state.confirm_trade_password"
            :right-icon="!state.confirmPasswordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.confirmPasswordStatus ? 'password' : 'text'"
            name="confirm_trade_password"
            :label="t('auth.confirmPassword')"
            required
            :placeholder="t('auth.pleaseConfirmPassword')"
            :rules="[
              { required: true, message: t('auth.pleaseConfirmPassword') },
              {
                validator: (val) => {
                  return val === state.new_trade_password;
                },
                message: t('auth.passwordMismatch'),
              },
            ]"
            @click-right-icon="state.confirmPasswordStatus = !state.confirmPasswordStatus"
          />
        </van-cell-group>
        <div class="mt-[40px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block type="primary" native-type="submit">
              {{ t('common.submit') }}
            </van-button>
          </div>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep() {
    .van-field__right-icon {
        i {
            font-size: 20px;
        }
    }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
