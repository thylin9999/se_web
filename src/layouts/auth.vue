<script setup lang="ts">
// import logoAuth from '~/assets/images/app/no_text_icon.png'
import logoAuth from '~/assets/images/home/header_title.png'
import logoAuthR from '~/assets/images/home/logoAuthR.png'

// import authKf from '~/assets/images/icons/icon_auth_kf.png'

// const common = useCommonStore()
const router = useRouter()

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="h-full w-full text-base text-dzPrimary">
    <div class="relative min-h-full w-full overflow-auto bg-white">
      <div class="bg1 w-full">
        <div
          class="left-0 right-0 top-0 z-[9] h-[50px] w-full flex-between-center bg-[#B2E6FF] pl-[6px] pr-[10px] text-white"
        >
          <div class="flex-center" @click="goHome">
            <div i-carbon:chevron-left class="text-xl font-500 text-[#fff]"></div>
            <div class="text-[#fff]">
              返回首頁
            </div>
          </div>
          <!--          <div class="flex-center"> -->
          <!--            <img :src="authKf" class="mr-[4px] w-[28px]" alt=""/> -->
          <!--            <a -->
          <!--              :href="common.config.kefu_link" -->
          <!--              target="_blank" -->
          <!--              rel="noopener noreferrer" -->
          <!--              class="text-sm text-dzPrimary" -->
          <!--            >聯繫客服</a> -->
          <!--          </div> -->
        </div>
        <div class="w-full pt-[10px] flex">
          <div class="w-[160px] flex flex-col mt-[50px]"
             style="align-items: center;">
            <p class="text-[#000] text-[30px]" style="font-family: monospace">Hello</p>
            <p class="text-[#000]">歡迎來到富邦理財</p>
          </div>
          <img :src="logoAuthR" class="img-logo ml-[10%] mt-[10%] block w-[110px]" alt="" />
          <!--          <p class="mt-[10px] text-center text-lg text-[#fcd9a2]"> -->
          <!--            南商 -->
          <!--          </p> -->
        </div>
      </div>
      <div class="absolute top-240px ml-[1%] w-[98%]">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bg-top {
  //background-image: linear-gradient(29.38deg, #ff8c3e 0%, #ff5545 43%, #0099E6 100%);
  //background: linear-gradient(to bottom, #f0c, #f0c 50%, #cc0 50%);
  //border-radius: 50% / 15%;

}

.bg1{
  height: 100vh;
  //background-image: url("../assets/images/user/login-bg-full.png");
  background-image: linear-gradient(to bottom, #B2E6FF 0%, #FBFCFC 43%, #FFFFFF 100%);
  background-repeat: repeat;
  background-size: 100% 100%;
}
</style>
