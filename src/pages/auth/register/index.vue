<script setup lang="ts">
import { showSuccessToast } from 'vant'
import { getStorage, setStorage } from '~/utils/storage'

const commonStore = useCommonStore()
const imageModules = import.meta.globEager('~/assets/images/country/*.png')
const route = useRoute()
const { fetchGlobalUserInfo } = useGlobalData()
const router = useRouter()
const navList = [
  { name: '登錄', path: '/auth/login' },
  { name: '註冊', path: '/auth/register' },
]

const images = Object.values(imageModules).map((module: any) => module.default)

const state = reactive({
  params: {
    username: (getStorage('userName') as string) ?? '',
    password: '',
    mobile: '',
    email: '',
    confirm_password: '',
  },
  showPopover: false,
  currentCountryCode: '86',
  currentCountryName: 'CN',
  rememberAccount: true,
  passwordStatus: false,
  confirmPasswordStatus: false,
})

function toPage(path: string) {
  router.push(path)
}
function handleCountryCode(values: any) {
  state.showPopover = false
  state.currentCountryCode = values.tel
  state.currentCountryName = values.short
}
async function onSubmit(values: any) {
  const res = await userRegister({
    username: values.username,
    password: values.password,
    mobile: values.mobile,
    email: values.email,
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
          v-model="state.params.username"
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
          <span class="auth-label__icon i-carbon:phone"></span>
          手機號
        </p>
        <van-field
          v-model="state.params.mobile"
          class="custom-field-border"
          name="mobile"
          placeholder="請填寫手機號"
          :rules="[
            { pattern: /^\d*$/, message: '請填寫數字' },
            { required: true, message: '請填寫手機號' },
          ]"
        >
          <template #right-icon>
            <van-popover v-model:show="state.showPopover" placement="bottom-end">
              <div class="country-pop">
                <div
                  v-for="(item, index) in countryCode"
                  :key="index"
                  class="country-pop__row"
                  :class="{ 'country-pop__row--on': item.tel === state.currentCountryCode }"
                  @click="handleCountryCode(item)"
                >
                  <img :src="images[index]" alt="" />
                  <span>{{ item.name }}</span>
                  <span>+{{ item.tel }}</span>
                </div>
              </div>
              <template #reference>
                <div class="country-ref">
                  <span>{{ state.currentCountryName }}</span>
                  <span>(+{{ state.currentCountryCode }})</span>
                  <span i-carbon:chevron-down class="text-[14px]"></span>
                </div>
              </template>
            </van-popover>
          </template>
        </van-field>

        <p class="auth-label">
          <span class="auth-label__icon i-carbon:email"></span>
          郵箱
        </p>
        <van-field
          v-model="state.params.email"
          class="custom-field-border"
          :required="false"
          name="email"
          placeholder="選填"
        />

        <p class="auth-label">
          <span class="auth-label__icon i-carbon:password"></span>
          密碼
        </p>
        <van-field
          v-model="state.params.password"
          class="custom-field-border"
          :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
          :type="!state.passwordStatus ? 'password' : 'text'"
          name="password"
          placeholder="6–12 位字母或數字"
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

        <p class="auth-label">
          <span class="auth-label__icon i-carbon:locked"></span>
          確認密碼
        </p>
        <van-field
          v-model="state.params.confirm_password"
          class="custom-field-border"
          :right-icon="!state.confirmPasswordStatus ? 'closed-eye' : 'eye-o'"
          :type="!state.confirmPasswordStatus ? 'password' : 'text'"
          name="confirm_password"
          placeholder="再次輸入密碼"
          maxlength="12"
          :rules="[
            {
              pattern: /^[A-Za-z0-9]{6,12}$/,
              message: '請填寫6到12位字母或者數字',
            },
            { required: true, message: '請填寫確認密碼' },
            {
              validator: (val) => val === state.params.password,
              message: '兩次密碼輸入不一致',
            },
          ]"
          @click-right-icon="state.confirmPasswordStatus = !state.confirmPasswordStatus"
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
          立即註冊
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<style scoped lang="scss">
@import '~/assets/styles/auth-form.scss';

.country-pop {
  width: 250px;
  max-height: 200px;
  padding: 12px 16px;
  overflow-y: auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);

  &__row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    font-size: 14px;
    color: #444;
    cursor: pointer;

    img {
      width: 24px;
    }

    &--on {
      color: #D0121A;
      font-weight: 600;
    }
  }
}

.country-ref {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 13px;
  color: #666;
}
</style>

<route lang="yaml">
meta:
  layout: auth
</route>
