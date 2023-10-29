<script setup lang="ts">
import { showSuccessToast } from 'vant'
import { getStorage, setStorage } from '~/utils/storage'
import authLock from '~/assets/images/icons/icon_auth_lock.png'
import authSafe from '~/assets/images/icons/icon_auth_safe.png'
import authUser from '~/assets/images/icons/icon_auth_user.png'

const commonStore = useCommonStore()
const route = useRoute()
const { fetchGlobalUserInfo } = useGlobalData()
const router = useRouter()
const navList = [
  {
    name: 'ログイン',
    path: '/auth/login',
  },
  {
    name: '登録',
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
    // 登录后需要弹框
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
  <div class="mt-[30px] w-full rounded-tl-[60px] bg-white p-[30px]">
    <div class="h-[30px] w-full flex-start-center">
      <div
        v-for="(item, index) in navList" :key="index" class="relative mr-[25px] mt-[20px] h-full text-lg font-500"
        :class="route.path === item.path && 'nav-active'" @click="toPage(item.path)"
      >
        {{ item.name }}
      </div>
    </div>
    <div class="mt-[30px] min-h-[362px] w-full">
      <van-form @submit="onSubmit">
        <van-cell-group>
          <van-field
            v-model="state.username" name="username" placeholder="ユーザー名を入力してください" :rules="[
              {
                pattern: /^[A-Za-z0-9]{6,12}$/,
                message: '6から12文字の英字または数字を入力してください',
              },
              { required: true, message: 'ユーザー名を入力してください' },
            ]"
          >
            <template #label>
              <img :src="authUser" class="relative top-[-4px] w-[28px]" alt="" />
            </template>
          </van-field>
          <van-field
            v-model="state.password" name="password" placeholder="パスワードを入力してください"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" maxlength="12" :rules="[
              {
                pattern: /^[A-Za-z0-9]{6,12}$/,
                message: '6から12文字の英字または数字を入力してください',
              },
              { required: true, message: 'パスワードを入力してください' },
            ]" @click-right-icon="state.passwordStatus = !state.passwordStatus"
          >
            <template #label>
              <img :src="authLock" class="relative top-[-4px] w-[28px]" alt="" />
            </template>
          </van-field>
          <van-field
            v-model="state.captcha" name="captcha" placeholder="認証コードを入力してください" :rules="[
              { pattern: /^\d{4}$/, message: '4桁の数字の認証コードを入力してください' },
              { required: true, message: '認証コードを入力してください' },
            ]"
          >
            <template #label>
              <img :src="authSafe" class="relative top-[-4px] w-[28px]" alt="" />
            </template>
            <template #right-icon>
              <img :src="captchaLink" class="h-[28px] w-[120px]" alt="" @click="handleCaptchaLink" />
            </template>
          </van-field>
          <div class="relative w-full">
            <div class="absolute right-0">
              <van-field name="rememberAccount">
                <template #input>
                  <van-checkbox v-model="state.rememberAccount">
                      アカウントを記憶
                  </van-checkbox>
                </template>
              </van-field>
            </div>
          </div>
        </van-cell-group>

        <div class="mb-[20px] mt-[80px]">
          <van-button color="linear-gradient(0deg, #E62E2E 0%, #991F1F 100%)" block native-type="submit">
            <span class="text-[18px] font-500 lh-[18px]">今すぐログイン</span>
          </van-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.nav-active::before {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 9;
  width: 80%;
  height: 2px;
  background-image: linear-gradient(90deg, #991F1F 4%, #E62E2E 96%);
}

.nav-active::after {
  content: "";
  position: absolute;
  top: 22px;
  right: 0;
  z-index: 9;
  width: 14px;
  height: 14px;
  opacity: 0.2;
  background: $primary-color;
  border-radius: 50%;
}

:deep() {
  .van-cell {
    padding: 12px 0px;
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
</style>

<route lang="yaml">
meta:
  layout: auth
</route>
