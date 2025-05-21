<script setup lang="ts">
// import logoAuth from '~/assets/images/app/no_text_icon.png'
import logoAuth from '~/assets/images/home/header_title.png'

// import authKf from '~/assets/images/icons/icon_auth_kf.png'

// const common = useCommonStore()
const router = useRouter()

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="h-full w-full text-base text-dzPrimary">
    <div class="relative min-h-full w-full overflow-auto bg-white overflow-hidden">
      <div class="bg1 w-full">
        <div
          class="left-0 right-0 top-0 z-[9] h-[50px] w-full flex-between-center pl-[6px] pr-[10px] text-white"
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
        <div class="w-full pt-[10px]">
          <img :src="logoAuth" class="img-logo m-auto block w-[110px]" alt="" />
          <!--          <p class="mt-[10px] text-center text-lg text-[#fcd9a2]"> -->
          <!--            悦秀 -->
          <!--          </p> -->
        </div>
      </div>
      <div class="absolute top-200px ml-[0%] w-[100%] h-[100%] hide-scrollbar overflow-auto">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bg-top {
  //background-image: linear-gradient(29.38deg, #ff8c3e 0%, #ff5545 43%, #CE0058 100%);
  //background: linear-gradient(to bottom, #f0c, #f0c 50%, #cc0 50%);
  //border-radius: 50% / 15%;

}

.bg1{
  height: 100vh;
  background-image: url("../assets/images/user/login-bg-full.png");
  background-repeat: repeat;
  background-size: 100% 100%;
}

.hide-scrollbar {
  scrollbar-width: none;      /* Firefox */
  -ms-overflow-style: none;   /* IE 10+ */
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;              /* Chrome, Safari, Edge */
}

</style>
