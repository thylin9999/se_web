<script setup lang="ts">
import { showSuccessToast } from 'vant'
import { getStorage, setStorage } from '~/utils/storage'
import authUser from '~/assets/images/icons/icon_auth_user.png'
import authLock from '~/assets/images/icons/icon_auth_lock.png'
import authSafe from '~/assets/images/icons/icon_auth_safe.png'

const commonStore = useCommonStore()
const route = useRoute()
const { fetchGlobalUserInfo } = useGlobalData()
const router = useRouter()
const navList = [
  {
    name: '登錄',
    path: '/auth/login',
  },
  {
    name: '註冊',
    path: '/auth/register',
  },
]

const captchaLink = ref(`${getApiUrl()}/api/captcha?${Date.now()}`)
const state = reactive({
  username: (getStorage('username') as string) ?? '',
  password: (getStorage('password') as string) ?? '',
  captcha: '',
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
    captcha: values.captcha,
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
  else {
    handleCaptchaLink()
  }
}

function handleCaptchaLink() {
  captchaLink.value = `${getApiUrl()}/api/captcha?${Date.now()}`
}
</script>

<template>
  <div class="auth-form">
    <div class="auth-tabs">
      <div
        v-for="(item, index) in navList" :key="index"
        class="auth-tab"
        :class="route.path === item.path && 'nav-active'"
        @click="toPage(item.path)"
      >
        {{ item.name }}
      </div>
    </div>
    <van-form @submit="onSubmit">
      <van-cell-group style="background: transparent">
        <p class="field-title">
          <img :src="authUser" alt="" />
          用戶名
        </p>
        <van-field
          v-model="state.username"
          class="custom-field-border" name="username" placeholder="請填寫用戶名" :rules="[
            {
              pattern: /^[A-Za-z0-9]{6,12}$/,
              message: '請填寫6到12位字母或者數字',
            },
            { required: true, message: '請填寫用戶名' },
          ]"
        />
        <p class="field-title">
          <img :src="authLock" alt="" />
          密碼
        </p>
        <van-field
          v-model="state.password"
          class="custom-field-border" name="password" placeholder="請填寫密碼"
          :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
          :type="!state.passwordStatus ? 'password' : 'text'" maxlength="12" :rules="[
            {
              pattern: /^[A-Za-z0-9]{6,12}$/,
              message: '請填寫6到12位字母或者數字',
            },
            { required: true, message: '請填寫密碼' },
          ]" @click-right-icon="state.passwordStatus = !state.passwordStatus"
        />
        <p class="field-title">
          <img :src="authSafe" alt="" />
          驗證碼
        </p>
        <van-field
          v-model="state.captcha"
          class="custom-field-border captcha-field" name="captcha" placeholder="請填寫驗證碼" :rules="[
            { pattern: /^\d{4}$/, message: '請填寫4位數字驗證碼' },
            { required: true, message: '請填寫驗證碼' },
          ]"
        >
          <template #button>
            <div class="captcha-box" @click="handleCaptchaLink">
              <img :src="captchaLink" alt="" />
            </div>
          </template>
        </van-field>
        <van-field name="rememberAccount" class="remember-field" style="background: transparent">
          <template #input>
            <van-checkbox v-model="state.rememberAccount" shape="round" checked-color="#003087">
              記住賬號
            </van-checkbox>
          </template>
        </van-field>
      </van-cell-group>

      <div class="submit-wrap">
        <van-button
          block type="primary"
          native-type="submit"
        >
          立即登錄
        </van-button>
        <a
          class="kefu-link"
          :href="commonStore.config.kefu_link"
          target="_blank"
          rel="noopener noreferrer"
        >
          聯繫客服
        </a>
      </div>
    </van-form>
  </div>
</template>

<style scoped lang="scss">
.auth-tabs {
  display: flex;
  gap: 28px;
  padding: 8px 0 12px;
}

.auth-tab {
  position: relative;
  color: #9CA3AF;
  font-size: 18px;
  line-height: 28px;
  cursor: pointer;
}

.nav-active {
  color: #003087;
  font-weight: 600;
}

.nav-active::after {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -8px;
  height: 3px;
  background-color: #003087;
  border-radius: 2px;
  content: '';
}

.field-title {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 16px 0 8px;
  color: #333;
  font-size: 13px;

  img {
    width: 16px;
    height: 16px;
  }
}

.submit-wrap {
  margin-top: 28px;
}

.kefu-link {
  display: block;
  margin-top: 16px;
  color: #003087;
  font-size: 14px;
  text-align: center;
  text-decoration: none;
}

:deep() {
  .van-cell {
    margin: 0;
    padding: 0;
    background: transparent;
  }

  .van-cell::after {
    display: none;
  }

  .van-field__label {
    width: auto;
  }

  .van-hairline--top-bottom::after {
    border: none;
  }

  .van-field__right-icon i {
    font-size: 20px;
    color: #bbb;
  }

  .custom-field-border {
    min-height: 44px;
    padding: 0 12px;
    overflow: hidden;
    background: #fff;
    border: 1px solid #E6E6E6;
    border-radius: 10px;
  }

  .custom-field-border .van-field__body {
    min-height: 44px;
  }

  .captcha-field {
    padding-right: 4px;
  }

  .remember-field {
    margin-top: 16px;
    padding: 0;
    border: none;
  }

  .van-checkbox__label {
    color: #666;
    font-size: 13px;
  }

  .van-button--primary {
    height: 46px;
    border-radius: 10px;
    font-size: 16px;
  }
}

.captcha-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 108px;
  height: 36px;
  overflow: hidden;
  background: #003087;
  border-radius: 8px;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>

<route lang="yaml">
meta:
  layout: auth
</route>
