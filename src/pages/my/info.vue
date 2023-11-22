<script setup lang="ts">
import { showSuccessToast } from 'vant'
import walletNav from './walletNav.vue'
import edit from '~/assets/images/icons/icon_edit.png'
import setting from '~/assets/images/icons/icon_setting.png'
import infoBg from '~/assets/images/auth/info_bg.png'
import logo from '~/assets/images/home/header_title.png'

const { fetchGlobalUserInfo } = useGlobalData()
const user = useUserStore()
const router = useRouter()
function toPage(path: string) {
  router.push(path)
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
</script>

<template>
  <div
    class="h-[285px] w-full bg-center-cover px-[15px] py-[20px]"
    :style="{ backgroundImage: `url(${infoBg})`, backgroundPosition: 'center' }"
  >
    <div class="flex-between-center">
      <div class="logo">
        <img :src="logo" class="w-[140px]" alt="" />
      </div>
      <img :src="setting" class="w-[24px]" alt="" @click="toPage('/my/setting')" />
    </div>
    <div class="info-box mt-[50px] flex-col">
      <div class="mt-[-30px] w-full flex-col-center">
        <van-uploader :after-read="afterRead">
          <UserAvatar
            round
            class="h-[60px] w-[60px]"
            :src="user.userInfo.url_img"
          />
        </van-uploader>
        <div>
          <span class="mx-[6px] max-w-[120px] text-nowrap-ellipsis text-lg text-assist3">{{ user.userInfo.username }}</span>
          <img :src="edit" alt="" class="w-[16px]" @click="toPage('/my/userCenter')" />
        </div>
      </div>
      <div class="mt-[15px] w-full flex-between-center">
        <div class="w-[50%] flex-col-center">
          <span class="mb-[4px] text-[22px] font-500">{{ formatAmount(user.balance, 2) }}</span>
          <span class="text-assist5">持倉賬戶</span>
        </div>
        <div class="w-[50%] flex-col-center">
          <span class="mb-[6px] text-[22px] font-500">{{ formatAmount(user.userInfo.profit, 2) }}</span>
          <span class="text-assist5">今日盈虧</span>
        </div>
      </div>

      <div class="card relative">
        <walletNav no-bg />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.info-box {
  background-image: linear-gradient(180deg, rgba(255,255,255,0.40) 0%, #FFFFFF 100%);
  border: 1px solid #FFFFFF;
  box-shadow: 0 2px 24px 0 rgba(0,0,0,0.06);
  border-radius: 10px;
}
</style>
