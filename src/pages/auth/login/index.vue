<script setup lang="ts">
import { showSuccessToast } from 'vant'
import { getStorage, setStorage } from '~/utils/storage'
import authLock from '~/assets/images/icons/icon_auth_lock.png'
import authSafe from '~/assets/images/icons/icon_auth_safe.png'
import authUser from '~/assets/images/icons/icon_auth_user.png'

const common = useCommonStore()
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

const captchaLink = ref(`${API_URL}/api/captcha?${Date.now()}`)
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
  captchaLink.value = `${API_URL}/api/captcha?${Date.now()}`
}
</script>

<template>
  <div class="form-box m-auto mt-[20px] w-[100%] h-[100%] rounded-2 bg-white p-[30px] py-[10px]">
        <div class="h-20px] w-[30%] flex-start-center text-center text-sm text-[#9CA3AF] py-[20px]">
          <div
            v-for="(item, index) in navList" :key="index" class="h-full w-[50%] lh-[20px]"
            :class="route.path === item.path && 'nav-active'" @click="toPage(item.path)"
          >
            {{ item.name }}
          </div>
        </div>
    <div class="mt-[0px] min-h-[362px] w-full">
      <van-form @submit="onSubmit">
        <van-cell-group>
          <p class="text-sm text-gray-700 p-8px">用戶名</p>
          <van-field
            class="custom-field-border"
            v-model="state.username" name="username" placeholder="請填寫用戶名" :rules="[
              {
                pattern: /^[A-Za-z0-9]{6,12}$/,
                message: '請填寫6到12位字母或者數字',
              },
              { required: true, message: '請填寫用戶名' },
            ]"
          >
            <template #label>
<!--              <img :src="authUser" class="relative top-[0px] w-[20px]" alt="" />-->
            </template>
          </van-field>
          <p class="text-sm text-gray-700 p-8px">密碼</p>
          <van-field
            class="custom-field-border"
            v-model="state.password" name="password" placeholder="請填寫密碼"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" maxlength="12" :rules="[
              {
                pattern: /^[A-Za-z0-9]{6,12}$/,
                message: '請填寫6到12位字母或者數字',
              },
              { required: true, message: '請填寫密碼' },
            ]" @click-right-icon="state.passwordStatus = !state.passwordStatus"
          >
            <template #label>
<!--              <img :src="authLock" class="relative top-[0px] w-[20px]" alt="" />-->
            </template>
          </van-field>
          <p class="text-sm text-gray-700  p-6px">驗證碼</p>
          <van-field
            class="custom-field-border"
            v-model="state.captcha" name="captcha" placeholder="請填寫驗證碼" :rules="[
              { pattern: /^\d{4}$/, message: '請填寫4位數字驗證碼' },
              { required: true, message: '請填寫驗證碼' },
            ]"
          >
            <template #label>
<!--              <img :src="authSafe" class="relative top-[8px] w-[20px]" alt="" />-->
            </template>
            <template #right-icon>
              <img :src="captchaLink" class="h-[28px] w-[120px]" alt="" @click="handleCaptchaLink" />
            </template>
          </van-field>
          <div class="relative w-full">
            <div class="absolute left-0">
              <van-field name="rememberAccount">
                <template #input>
                  <van-checkbox v-model="state.rememberAccount" checked-color="#CE0058" class="text-[#CE0058]">
                    記住賬號
                  </van-checkbox>
                </template>
              </van-field>
            </div>
          </div>
        </van-cell-group>

        <div class="mb-[20px] mt-[40px]">
          <van-button
            block type="primary"
            native-type="submit"
          >
            立即登錄
          </van-button>
        </div>
<!--        <div class="mb-[20px]" @click="toPage('/auth/register')">-->
<!--          <van-button-->
<!--            block-->
<!--            native-type="submit"-->
<!--          >-->
<!--            立即註冊-->
<!--          </van-button>-->
<!--        </div>-->
        <div class="text-right">
          <a :href="common.config.kefu_link" target="_blank" rel="noopener noreferrer" class="text-sm text-[#CE0058]">聯繫客服</a>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.form-box {
  //background: #FFFFFF;
  //box-shadow: 0 5px 15px 0 rgba(0, 0, 0, 0.10);
  //border-radius: 20px 20px 20px 20px;
}
.nav-active {
  //font-size: 22px;
  color: #CE0058;
  //background-color: #CE0058;
  position: relative;
}
.nav-active::after {
  position: absolute;
  width: 50%;
  left: 25%;
  height: 3px;
  bottom: -6px;
  background-color: #CE0058;
  content: '';
  //font-size: 22px;
  //color: #CE0058;
  //background-color: #CE0058;
}

:deep() {
  .van-cell {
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
  border: 1px solid #CBCCCE;
  border-radius: 8px;
}
</style>

<route lang="yaml">
meta:
  layout: auth
</route>
