<script setup lang="ts">
import { showSuccessToast } from 'vant'

// import walletNav from './walletNav.vue'

// import edit from '~/assets/images/icons/icon_edit.png'
import setting from '~/assets/images/icons/icon_setting.png'

import infoBg from '~/assets/images/auth/info_bg.png'

// const infoBg = 'to right, #ff5947 5%, #ff5f43 57%,#ff8c3e 100%'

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
<!--  <div class="w-full px-[15px] py-[20px] bg-[#ccc]" :style="{ background: `url(${infoBg}) 80% 5% no-repeat`, backgroundSize: '30%' }">-->
  <div class="w-full px-[15px] py-[20px] bg-[#ccc]">
    <div class="flex-between-center">
      <img :src="setting" class="w-[24px]" alt="" @click="toPage('/my/setting')" />
    </div>
    <div class="flex-col-start mt-[0px] mt-[0px] w-full flex items-center">
      <van-uploader :after-read="afterRead" disabled>
        <UserAvatar
          round
          class="h-[60px] w-[60px]"
          :src="user.userInfo.url_img"
        />
      </van-uploader>
      <div class="flex flex-col" @click="toPage('/my/userCenter')">
        <span class="mx-[6px] max-w-[120px] text-nowrap-ellipsis text-lg text-[#000]">{{ user.userInfo.username }}</span>
        <span class="mx-[6px] mt-[6px] max-w-[120px] text-nowrap-ellipsis text-base text-[#000]">ID:{{ user.userInfo.id }}</span>
      </div>
    </div>

    <div class="border border-[#FBF1EA] rounded-5 border-solid bg-[#fff]">
      <div class="m-auto my-[10px] w-[90%] flex-col border border-3 border-[#E4E2DF] rounded-10 border-solid bg-[#DBA26B]">
        <div class="info-top h-[50px] w-[96%] flex-center">
          <div class="w-[45%] flex-col-center">
            <span class="mb-[4px] text-[16px] text-[#fff]">{{ formatAmount(user.balance, 2) }}</span>
            <span class="text-[#fff]">持倉賬戶</span>
          </div>
          <div class="w-[45%] flex-col-center">
            <span class="mb-[6px] text-[16px] text-[#fff]">{{ formatAmount(user.userInfo.profit, 2) }}</span>
            <span class="text-[#fff]">今日盈虧</span>
          </div>
        </div>

        <div class="card relative">
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.flex-between-center{
  justify-content: flex-end;
}
</style>
