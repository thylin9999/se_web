<script setup lang="ts">
import authKf from '~/assets/images/icons/icon_auth_kf.png'
import logoAuth from '~/assets/images/auth/logo_auth.png'

// import login_bg from '~/assets/images/auth/login_bg.png'

// import headerBg from '~/assets/images/trade/header_bg.png'
// const bg = "background: linear-gradient(to bottom,#46D200 100%,#0473EA 100%);"
const common = useCommonStore()
const router = useRouter()

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="h-full w-full text-base text-dzPrimary">
    <div class="bg-main min-h-full w-full overflow-auto">
      <!-- 顶部部分 -->
      <div class="relative w-full pt-[0px]">
        <div>
          <div class="left-0 right-0 top-0 z-[9] h-[50px] w-full flex-between-center pl-[6px] pr-[10px] text-white">
            <div class="flex-center" @click="goHome">
              <div i-carbon:chevron-left class="text-xl font-500"></div>
              <div class="text-md text-[#fff]">
                返回首頁
              </div>
            </div>
            <div class="flex-center">
              <img :src="authKf" class="mr-[4px] w-[28px]" alt="" />
              <a
                :href="common.config.kefu_link"
                target="_blank"
                rel="noopener noreferrer"
                class="text-sm text-[#fff]"
              >聯繫客服</a>
            </div>
          </div>
          <div class="top-img m-[auto] h-[80px] w-[90%] flex flex justify-between">
            <div class="flex flex-col justify-center text-[#fff]">
              <p class="text-[28px]">
                Hello
              </p>
              <p class="font-monospace text-[20px]">
                歡迎來到星展理財
              </p>
            </div>
            <img :src="logoAuth" class="h-[70px] w-[70px]" alt="" />
          </div>
        </div>
        <!-- form 表单 -->
        <div class="box-form absolute">
          <div class="w-full">
            <RouterView class="mt-[20px]" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.text-dzPrimary{
  background-image: url("~/assets/images/auth/login_bg.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
</style>
