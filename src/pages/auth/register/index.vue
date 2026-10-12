<script setup lang="ts">
import { showSuccessToast } from 'vant'
import { getStorage, setStorage } from '~/utils/storage'
import authLock from '~/assets/images/icons/icon_auth_lock.png'
import authSafe from '~/assets/images/icons/icon_auth_safe.png'
import authUser from '~/assets/images/icons/icon_auth_user.png'
import authMobile from '~/assets/images/icons/icon_auth_mobile.png'
import authEmail from '~/assets/images/icons/icon_auth_email.png'

const commonStore = useCommonStore()
const imageModules = import.meta.globEager('~/assets/images/country/*.png')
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

const images = Object.values(imageModules).map((module: any) => module.default)

const state = reactive({
  params: {
    username: (getStorage('userName') as string) ?? '',
    password: '',
    mobile: '',
    email: '',
    confirm_password: '',
    captcha: '',
  },
  showPopover: false,
  currentCountryCode: '86',
  currentCountryName: 'CN',
  captchaLink: `${getApiUrl()}/api/captcha?${Date.now()}`,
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
    captcha: values.captcha,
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
  else {
    handleCaptchaLink()
  }
}
function handleCaptchaLink() {
  state.captchaLink = `${getApiUrl()}/api/captcha?${Date.now()}`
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
          v-model="state.params.username"
          class="custom-field-border" name="username" placeholder="請填寫用戶名" :rules="[
            {
              pattern: /^[A-Za-z0-9]{6,12}$/,
              message: '請填寫6到12位字母或者數字',
            },
            { required: true, message: '請填寫用戶名' },
          ]"
        />
        <p class="field-title">
          <img :src="authMobile" alt="" />
          手機號
        </p>
        <van-field
          v-model="state.params.mobile"
          class="custom-field-border" name="mobile" placeholder="請填寫手機號" :rules="[
            { pattern: /^\d*$/, message: '請填寫數字' },
            { required: true, message: '請填寫手機號' },
          ]"
        >
          <template #right-icon>
            <van-popover v-model:show="state.showPopover" placement="bottom-end">
              <div class="h-[200px] w-[250px] overflow-y-auto rounded-[8px] bg-white p-[20px] shadow-base">
                <div
                  v-for="(item, index) in countryCode" :key="index" class="mb-[14px] flex-start-center text-sm"
                  :class="item.tel === state.currentCountryCode
                    && 'text-[#FF6600]'
                  " @click="handleCountryCode(item)"
                >
                  <img :src="images[index]" alt="" class="w-[24px]" />
                  <span class="mx-[6px]">{{ item.name }}</span>
                  <span>+{{ item.tel }}</span>
                </div>
              </div>
              <template #reference>
                <div class="flex-center">
                  <span>{{ state.currentCountryName }}</span>
                  <span class="mx-[2px]">{{
                    `(+${state.currentCountryCode})`
                  }}</span>
                  <div i-carbon:chevron-down></div>
                </div>
              </template>
            </van-popover>
          </template>
        </van-field>
        <p class="field-title">
          <img :src="authEmail" alt="" />
          郵箱
        </p>
        <van-field v-model="state.params.email" class="custom-field-border" :required="false" name="email" placeholder="請填寫郵箱(非必填)" />
        <p class="field-title">
          <img :src="authLock" alt="" />
          密碼
        </p>
        <van-field
          v-model="state.params.password"
          class="custom-field-border" :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
          :type="!state.passwordStatus ? 'password' : 'text'" name="password" placeholder="請填寫密碼" maxlength="12"
          :rules="[
            {
              pattern: /^[A-Za-z0-9]{6,12}$/,
              message: '請填寫6到12位字母或者數字',
            },
            { required: true, message: '請填寫密碼' },
          ]" @click-right-icon="state.passwordStatus = !state.passwordStatus"
        />
        <p class="field-title">
          <img :src="authLock" alt="" />
          確認密碼
        </p>
        <van-field
          v-model="state.params.confirm_password"
          class="custom-field-border"
          :right-icon="!state.confirmPasswordStatus ? 'closed-eye' : 'eye-o'"
          :type="!state.confirmPasswordStatus ? 'password' : 'text'" name="confirm_password" placeholder="請填寫確認密碼"
          maxlength="12" :rules="[
            {
              pattern: /^[A-Za-z0-9]{6,12}$/,
              message: '請填寫6到12位字母或者數字',
            },
            { required: true, message: '請填寫確認密碼' },
            {
              validator: (val) => {
                return val === state.params.password;
              },
              message: '兩次密碼輸入不一致',
            },
          ]" @click-right-icon="state.confirmPasswordStatus = !state.confirmPasswordStatus"
        />
        <p class="field-title">
          <img :src="authSafe" alt="" />
          驗證碼
        </p>
        <van-field
          v-model="state.params.captcha"
          class="custom-field-border captcha-field" name="captcha" placeholder="請填寫驗證碼" maxlength="4" :rules="[
            { pattern: /^\d{4}$/, message: '請填寫4位數字驗證碼' },
            { required: true, message: '請填寫驗證碼' },
          ]"
        >
          <template #button>
            <div class="captcha-box" @click="handleCaptchaLink">
              <img :src="state.captchaLink" alt="" />
            </div>
          </template>
        </van-field>
        <van-field name="rememberAccount" class="remember-field" style="background: transparent">
          <template #input>
            <van-checkbox v-model="state.rememberAccount" shape="round" checked-color="#FF6600">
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
          立即註冊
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
  color: #FF6600;
  font-weight: 600;
}

.nav-active::after {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -8px;
  height: 3px;
  background-color: #FF6600;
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
  padding-bottom: 40px;
}

.kefu-link {
  display: block;
  margin-top: 16px;
  color: #FF6600;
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
  background: #FF6600;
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
