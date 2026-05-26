<script setup lang="ts">
import { showSuccessToast } from 'vant'

// import walletNav from './walletNav.vue'

// import edit from '~/assets/images/icons/icon_edit.png'
import setting from '~/assets/images/icons/icon_setting.png'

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
  <div class="header-bg w-full px-[15px] py-[10px]">
    <div class="h-[60px] w-full flex items-center justify-center text-center text-[18px] font-bold text-[#fff]">
      个人中心
    </div>
    <div class="com-shadow rounded-3 p-[10px] bg-gradient-to-b from-[#D2E3FF] to-white">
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
          <span class="mx-[6px] max-w-[120px] text-nowrap-ellipsis text-lg text-[#000]">{{ user.userInfo.username
          }}</span>
          <span
            class="mx-[6px] mt-[6px] max-w-[120px] text-nowrap-ellipsis text-base text-[#000]"
          >ID:{{ user.userInfo.id
          }}</span>
        </div>
      </div>

      <div>
        <div class="m-auto my-[10px] w-[90%] flex-col">
          <div class="info-top h-[50px] w-[96%] flex-center">
            <div class="w-[45%] flex flex-col items-center justify-evenly">
              <span class="text-[#000]">帳戶餘額</span>
              <span class="mt-[6px] text-[16px] text-[#000]">{{ formatAmount(user.balance, 2) }}</span>
            </div>
            <div class="w-[45%] flex flex-col items-center justify-evenly">
              <span class="text-[#000]">今日獲利</span>
              <span class="mt-[6px] text-[16px] text-[#005EFF]">{{ formatAmount(user.userInfo.profit, 2) }}</span>
            </div>
          </div>

          <div class="card relative">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.flex-between-center {
  justify-content: flex-end;
}

.header-bg {
  background-image: url("../../assets/images/home/top_bg.png");
  background-size: 100% 70%;
  position: relative;
  background-repeat: no-repeat;
}
</style>
