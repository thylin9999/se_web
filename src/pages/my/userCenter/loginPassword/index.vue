<script setup lang="ts">
import { showSuccessToast } from 'vant'

const { t } = useI18n()
const router = useRouter()
const { fetchGlobalUserInfo } = useGlobalData()
const state = reactive({
  password: '',
  new_password: '',
  confirm_password: '',
  passwordStatus: false,
  newPasswordStatus: false,
  confirmPasswordStatus: false,
})

function toPage(path: string) {
  router.push(path)
}

async function onSubmit(values: any) {
  const res = await updatePassword({
    password: values.password,
    new_password: values.new_password,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    fetchGlobalUserInfo()
    toPage('/my/userCenter')
  }
}
</script>

<template>
  <div class="h-full w-full">
    <NavBar :title="t('my.loginPwdManage')" />
    <div class="w-full">
      <van-form @submit="onSubmit">
        <van-cell-group>
          <van-field
            v-model="state.password"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'"
            name="password"
            :label="t('my.oldLoginPwd')"
            required
            :placeholder="t('my.pleaseOldLoginPwd')"
            :rules="[{ required: true, message: t('my.pleaseOldLoginPwd') }]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
          <van-field
            v-model="state.new_password"
            :right-icon="!state.newPasswordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.newPasswordStatus ? 'password' : 'text'"
            name="new_password"
            :label="t('my.newLoginPwd')"
            required
            :placeholder="t('my.pleaseNewLoginPwd')"
            :rules="[{ required: true, message: t('my.pleaseNewLoginPwd') }]"
            @click-right-icon="state.newPasswordStatus = !state.newPasswordStatus"
          />
          <van-field
            v-model="state.confirm_password"
            :right-icon="!state.confirmPasswordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.confirmPasswordStatus ? 'password' : 'text'"
            name="confirm_password"
            :label="t('auth.confirmPassword')"
            required
            :placeholder="t('auth.pleaseConfirmPassword')"
            :rules="[
              { required: true, message: t('auth.pleaseConfirmPassword') },
              {
                validator: (val) => {
                  return val === state.new_password;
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
