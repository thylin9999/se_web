<script setup lang="ts">
import { showSuccessToast } from 'vant'
import { getStorage, setStorage } from '~/utils/storage'

const commonStore = useCommonStore()
const route = useRoute()
const { fetchGlobalUserInfo } = useGlobalData()
const router = useRouter()
const navList = [
  { name: '登錄', path: '/auth/login' },
  { name: '註冊', path: '/auth/register' },
]

const state = reactive({
  username: (getStorage('username') as string) ?? '',
  password: (getStorage('password') as string) ?? '',
  rememberAccount: true,
  passwordStatus: false,
})

function toPage(path: string) {
  router.push(path)
}
async function onSubmit(values: any) {
  const res = await userLogin({
    username: values.username,
    password: values.password,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)

    if (values.rememberAccount) {
      setStorage('username', values.username)
      setStorage('password', values.password)
    }
    userToken.setToken(res.data.token)
    commonStore.setNoticeDialog(true)
    toPage('/')
    fetchGlobalUserInfo()
  }
}
</script>

<template>
  <div class="auth-form">
    <div class="auth-tabs">
      <button
        v-for="(item, index) in navList"
        :key="index"
        type="button"
        class="auth-tab"
        :class="{ 'auth-tab--active': route.path === item.path }"
        @click="toPage(item.path)"
      >
        {{ item.name }}
      </button>
    </div>

    <van-form @submit="onSubmit">
      <van-cell-group style="background: transparent">
        <p class="auth-label">
          <span class="auth-label__icon i-carbon:user"></span>
          用戶名
        </p>
        <van-field
          v-model="state.username"
          class="custom-field-border"
          name="username"
          placeholder="6–12 位字母或數字"
          :rules="[
            {
              pattern: /^[A-Za-z0-9]{6,12}$/,
              message: '請填寫6到12位字母或者數字',
            },
            { required: true, message: '請填寫用戶名' },
          ]"
        />

        <p class="auth-label">
          <span class="auth-label__icon i-carbon:password"></span>
          密碼
        </p>
        <van-field
          v-model="state.password"
          class="custom-field-border"
          name="password"
          placeholder="6–12 位字母或數字"
          :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
          :type="!state.passwordStatus ? 'password' : 'text'"
          maxlength="12"
          :rules="[
            {
              pattern: /^[A-Za-z0-9]{6,12}$/,
              message: '請填寫6到12位字母或者數字',
            },
            { required: true, message: '請填寫密碼' },
          ]"
          @click-right-icon="state.passwordStatus = !state.passwordStatus"
        />

        <van-field name="rememberAccount" class="remember-field" style="background: transparent">
          <template #input>
            <van-checkbox v-model="state.rememberAccount" shape="square" checked-color="#D0121A">
              記住賬號
            </van-checkbox>
          </template>
        </van-field>
      </van-cell-group>

      <div class="auth-submit">
        <van-button block type="primary" native-type="submit">
          立即登錄
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<style scoped lang="scss">
@import '~/assets/styles/auth-form.scss';
</style>

<route lang="yaml">
meta:
  layout: auth
</route>
