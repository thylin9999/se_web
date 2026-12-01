<script setup lang="ts">
import { showSuccessToast } from 'vant'
import { getStorage, setStorage } from '~/utils/storage'
import authLock from '~/assets/images/icons/icon_auth_lock.png'
import authSafe from '~/assets/images/icons/icon_auth_safe.png'
import authUser from '~/assets/images/icons/icon_auth_user.png'
import authMobile from '~/assets/images/icons/icon_auth_mobile.png'
import authEmail from '~/assets/images/icons/icon_auth_email.png'

const common = useCommonStore()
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
  <div class="m-auto mt-[0px] h-[100%] w-[100%] rounded-2 p-[10px] py-[10px]">
    <!--    <div class="h-20px] w-[100%] flex py-[20px] text-center text-sm text-[#9CA3AF]"> -->
    <!--      <div -->
    <!--        v-for="(item, index) in navList" :key="index" class="h-full w-[50%] text-[20px] lh-[20px]" -->
    <!--        :class="route.path === item.path && 'nav-active'" @click="toPage(item.path)" -->
    <!--      > -->
    <!--        {{ item.name }} -->
    <!--      </div> -->
    <!--    </div> -->
    <div class="mt-[0px] min-h-[362px] w-full">
      <van-form @submit="onSubmit">
        <van-cell-group style="background: transparent">
          <!--          <p class="text-sm text-gray-700 p-8px">用戶名</p> -->
          <van-field
            v-model="state.params.username"
            class="custom-field-border" name="username" placeholder="請填寫用戶名" :rules="[
              {
                pattern: /^[A-Za-z0-9]{6,12}$/,
                message: '請填寫6到12位字母或者數字',
              },
              { required: true, message: '請填寫用戶名' },
            ]"
          >
            <template #label>
              <img :src="authUser" class="relative top-[0px] ml-[10px] w-[20px]" alt="" />
            </template>
          </van-field>
          <!--          <p class="text-sm text-gray-700 p-8px">手機號</p> -->
          <van-field
            v-model="state.params.mobile"
            class="custom-field-border" name="mobile" placeholder="請填寫手機號" :rules="[
              { pattern: /^\d*$/, message: '請填寫數字' },
              { required: true, message: '請填寫手機號' },
            ]"
          >
            <template #label>
              <img :src="authMobile" class="relative top-[0] ml-[10px] w-[20px]" alt="" />
            </template>
            <template #right-icon>
              <van-popover v-model:show="state.showPopover" placement="bottom-end">
                <div class="h-[200px] w-[250px] overflow-y-auto rounded-[8px] bg-white p-[20px] shadow-base">
                  <div
                    v-for="(item, index) in countryCode" :key="index" class="mb-[14px] flex-start-center text-sm"
                    :class="item.tel === state.currentCountryCode
                      && 'text-[#2563eb]'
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
          <!--          <p class="text-sm text-gray-700 p-8px">郵箱</p> -->
          <van-field v-model="state.params.email" class="custom-field-border" :required="false" name="email" placeholder="請填寫郵箱(非必填)">
            <template #label>
              <img :src="authEmail" class="relative top-[2px] ml-[10px] w-[20px]" alt="" />
            </template>
          </van-field>
          <!--          <p class="text-sm text-gray-700 p-8px">密碼</p> -->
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
          >
            <template #label>
              <img :src="authLock" class="relative top-[0px] ml-[10px] w-[20px]" alt="" />
            </template>
          </van-field>
          <!--          <p class="text-sm text-gray-700 p-8px">確認密碼</p> -->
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
          >
            <template #label>
              <img :src="authLock" class="relative top-[0px] ml-[10px] w-[20px]" alt="" />
            </template>
          </van-field>
          <!--          <p class="text-sm text-gray-700 p-8px">驗證碼</p> -->
          <van-field
            v-model="state.params.captcha"
            class="custom-field-border" name="captcha" placeholder="請填寫驗證碼" maxlength="4" :rules="[
              { pattern: /^\d{4}$/, message: '請填寫4位數字驗證碼' },
              { required: true, message: '請填寫驗證碼' },
            ]"
          >
            <template #label>
              <img :src="authSafe" class="relative top-[8px] ml-[10px] w-[20px]" alt="" />
            </template>
            <template #right-icon>
              <img :src="state.captchaLink" class="ml-[10px] h-[28px] w-[120px]" alt="" @click="handleCaptchaLink" />
            </template>
          </van-field>
          <div class="relative w-full">
            <div class="absolute left-0">
              <van-field name="rememberAccount" style="background: transparent">
                <template #input>
                  <van-checkbox v-model="state.rememberAccount" checked-color="#ccc">
                    記住賬號
                  </van-checkbox>
                </template>
              </van-field>
            </div>
          </div>
        </van-cell-group>
        <div class="h-[30px] text-center">
          <!--            <a :href="common.config.kefu_link" target="_blank" rel="noopener noreferrer" class="text-sm text-[#333]"> -->
          <!--              <img :src="kf_icon" alt="" /> -->
          <!--            </a> -->
        </div>
        <div class="mb-[20px] mt-[20px]" @click="toPage('/auth/login')">
          <van-button
            block
            native-type="submit"
          >
            去登錄
          </van-button>
        </div>
        <div class="mt-[10px] pb-[240px]">
          <van-button
            block type="primary"
            native-type="submit"
          >
            立即註冊
          </van-button>
          <!--          <div class="mt-[30px] h-[30px] text-center"> -->
          <!--            <a :href="common.config.kefu_link" target="_blank" rel="noopener noreferrer" class="text-sm text-[#333]"> -->
          <!--              <img class="h-[48px] w-[48px]" :src="kf_icon" alt="" /> -->
          <!--            </a> -->
          <!--          </div> -->
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.nav-active {
  color: #333;
  position: relative;
}
//.nav-active::after {
//  position: absolute;
//  width: 50%;
//  left: 25%;
//  height: 3px;
//  bottom: -6px;
//  background-color: #2563eb;
//  content: '';
//  //font-size: 22px;
//  //color: #2563eb;
//  //background-color: #2563eb;
//}

:deep() {
  .van-cell {
    margin: 20px 0;
    padding: 6px 0px;
  }

  .van-field__label {
    width: auto;
  }

  .van-hairline--top-bottom::after {
    border: none;
  }

  .van-field__right-icon {
    i {
      font-size: 20px;
    }
  }
}
.custom-field-border{
  //border: 1px solid #CBCCCE;
  border-radius: 8px;
}
.van-cell{
  padding-right: 10px;
}
.van-button--default{
  border-radius: 30px;
  background-image: linear-gradient(-77deg, #fff 0%, #fff 96%)!important;
  color: #000!important;
  border: none;
}
</style>

<route lang="yaml">
meta:
  layout: auth
</route>
