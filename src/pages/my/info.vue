<script setup lang="ts">
import { showConfirmDialog, showSuccessToast } from 'vant'
import setting from '~/assets/images/icons/icon_setting.png'
import edit from '~/assets/images/icons/icon_edit.png'
import notLogin from '~/assets/images/user/not_login.png'

const commonStore = useCommonStore()
const { fetchGlobalUserInfo, isDemoAccount } = useGlobalData()
const user = useUserStore()
const router = useRouter()
const token = userToken.getToken()
function toPage(path: string, item?: any) {
  if (item && item.validateDemo) {
    if (isDemoAccount())
      return
  }
  router.push(path)
}
function toLogin() {
  router.push('/login')
}
async function afterRead(file: any) {
  const formData = new FormData()
  formData.append('avatar', file.file)
  const res = await uploadAvatar(formData)
  if (res.data.code === 200) {
    showSuccessToast(res.data.msg)
    fetchGlobalUserInfo()
  }
}

function autoDemo() {
  showConfirmDialog({
    className: 'auto-login-dialog',
    confirmButtonColor: '#FF5500',
    message:
      '确定的登录试玩账号？',
  })
    .then(async () => {
      const res = await autoLogin()
      if (res.code === 200) {
        userToken.setToken(res.data.token)
        // 登录后需要弹框
        commonStore.setNoticeDialog(true)
        toPage('/')
        fetchGlobalUserInfo()
      }
    })
    .catch(() => {
    // on cancel
    })
}
</script>

<template>
  <div
    class="h-[285px] w-full bg-center-cover p-[20px]"
    style="background-image: linear-gradient(180deg, #FFFFFF 9%, #FFCCCC 43%, #FFCCCC 100%);"
  >
    <div class="flex-between-center">
      <div v-if="token" class="flex-center">
        <UserAvatar round class="h-[34px] w-[34px]" :src="user.userInfo.url_img" />

        <span class="mx-[6px] max-w-[120px] text-nowrap-ellipsis text-md text-assist3">{{ user.userInfo.username }}</span>
        <img :src="edit" alt="" class="w-[16px]" @click="toPage('/my/userCenter', { validateDemo: true })" />
      </div>
      <!-- 未登录 -->
      <div v-else class="flex-center" @click="toLogin">
        <img :src="notLogin" alt="" class="w-[34px]" />
        <span class="mx-[6px] max-w-[120px] text-nowrap-ellipsis text-lg text-assist3">登录/注册</span>
      </div>
      <div class="flex-center">
        <span v-if="!token" class="auto-login mr-[10px] px-[5px] text-base lh-[20px] text-assist1" @click="autoDemo">一键登录</span>
        <img :src="setting" class="w-[24px]" alt="" @click="toPage('/my/setting')" />
      </div>
    </div>
    <div class="mt-[10px] w-full flex-col-center">
      <template v-if="token">
        <van-uploader :after-read="afterRead" :disabled="isDemoAccount()">
          <UserAvatar round class="h-[60px] w-[60px]" :src="user.userInfo.url_img" />
        </van-uploader>
        <h2 class="mt-[10px] text-[24px] font-500 text-assist3">
          广银理财 &nbsp; 幸福相伴
        </h2>
      </template>
      <template v-else>
        <p class="mt-[34px] text-lg text-assist3">
          登录广银，拥抱财富
        </p>
        <span
          class="login-btn mt-[15px] h-[36px] w-[120px] text-center text-base lh-[36px] text-white"
          @click="toLogin"
        >立即登录</span>
      </template>
      <div class="mt-[25px] w-full flex-between-center">
        <div class="w-[50%] flex-col-center">
          <span v-if="token" class="mb-[6px] text-xl font-500">{{ formatMoney1(user.balance.toFixed(2)) }}</span>
          <span v-else class="mb-[6px] text-xl font-500">0.00</span>
          <span class="text-assist5">持仓账户</span>
        </div>
        <div class="w-[50%] flex-col-center">
          <span v-if="token" class="mb-[6px] text-xl font-500">{{ formatMoney1(user.userInfo.profit.toFixed(2)) }}</span>
          <span v-else class="mb-[6px] text-xl font-500">0,00</span>
          <span class="text-assist5">今日盈亏</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.login-btn {
  background-image: linear-gradient(0deg, #991F1F 0%, #E62E2E 100%);
  border-radius: 25px;
}
.auto-login{
  border: 1px solid #eee;
  border-radius: 15px;
  line-height: 20px;
}
</style>
