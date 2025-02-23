<script setup lang="ts">
import { showSuccessToast } from 'vant'
import walletNav from './walletNav.vue'

// import edit from '~/assets/images/icons/icon_edit.png'
import setting from '~/assets/images/icons/icon_setting.png'

// import message from '~/assets/images/icons/icon_messages.png'
// import infoBg from '~/assets/images/auth/info_bg.png'
// const infoBg = 'to right, #ff5947 5%, #ff5f43 57%,#ff8c3e 100%'
// import infoBg from '~/assets/images/user/my-bg.png'
import icon from '~/assets/images/user/img_wallet.png'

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
  <!--  <div class="h-[485px] w-full px-[15px] py-[20px]" :style="{ background: `url(${infoBg})`, backgroundSize: '100% 100%' }"> -->
  <div class="bg h-[435px] w-full px-[15px] py-[20px]">
    <div class="flex-between-center">
      <!--      <img :src="message" class="w-[24px] mr-[16px]" alt="" @click="toPage('/my/msgManage')"/> -->
      <img :src="setting" class="w-[24px]" alt="" @click="toPage('/my/setting')" />
    </div>
    <div class="flex-col-start mt-[0px] mt-[0px] w-full flex items-center">
      <van-uploader :after-read="afterRead">
        <UserAvatar
          round
          class="h-[60px] w-[60px]"
          :src="user.userInfo.url_img"
        />
      </van-uploader>
      <div class="flex flex-col" @click="toPage('/my/userCenter')">
        <span class="mx-[6px] max-w-[120px] text-nowrap-ellipsis text-lg text-[#fff]">{{ user.userInfo.username }}</span>
        <span class="mx-[6px] mt-[6px] max-w-[120px] text-nowrap-ellipsis text-base text-[#fff]">ID:{{ user.userInfo.id }}</span>
        <!--        <img :src="edit" alt="" class="w-[16px]" /> -->
      </div>
      <!--      <div class="flex-1 flex items-center justify-end"> -->
      <!--        <img :src="headerTitle" class="w-[50%]" alt=""> -->
      <!--      </div> -->
    </div>
    <walletNav no-bg />
    <div class="info-box mt-[0px] flex-col py-[30px]">
      <div class="pl-[30px] text-left">
        資產（元）
      </div>
      <div class="info-top h-[60px] w-[96%] flex-between-center">
        <div class="w-[50%] flex-col-center">
          <span class="mb-[4px] text-[22px] font-500 text-[#000]">{{ formatAmount(user.balance, 2) }}</span>
          <span class="text-[#333]">持倉賬戶</span>
        </div>
        <div class="w-[50%] flex-col-center">
          <span class="mb-[6px] text-[22px] font-500 text-[#000]">{{ formatAmount(user.userInfo.profit, 2) }}</span>
          <span class="text-[#333]">今日盈虧</span>
        </div>
        <div>
          <img class="w-[80px]" :src="icon" alt="" />
        </div>
      </div>

      <div class="card relative">
        <!--        <walletNav no-bg /> -->
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bg{
  background: linear-gradient( 60deg, #F6F7FA, #FBB86B);
}
.info-box {
  //background-image: linear-gradient(180deg, #D6E4F9 0%, #FCFEFF 100%);
  background-image: url("../../assets/images/home/top_bg.png");
  background-size: 100% auto;
  box-shadow: 0 2px 24px 0 rgba(0, 0, 0, 0.06);
  border-radius: 10px;
}

.flex-between-center{
  justify-content: flex-end;
}
</style>
