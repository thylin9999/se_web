<script setup lang="ts">
import logoAuth from '~/assets/images/auth/logo_auth.png'
import authKf from '~/assets/images/icons/icon_auth_kf.png'

const common = useCommonStore()
const router = useRouter()

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="h-full w-full text-base text-dzPrimary">
    <div class="bg-main min-h-full w-full overflow-auto">
      <div class="w-full pt-[50px]">
        <div
          class="fixed left-0 right-0 top-0 z-[9] h-[50px] w-full flex-between-center pl-[6px] pr-[10px] text-white"
        >
          <div class="flex-center" @click="goHome">
            <div i-carbon:chevron-left class="text-xl font-500 text-dzPrimary"></div>
            <div class="text-md text-dzPrimary">
              返回首頁
            </div>
          </div>
          <div class="flex-center">
            <img :src="authKf" class="mr-[4px] w-[28px]" alt="" />
            <a
              :href="common.config.kefu_link"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm text-dzPrimary"
            >聯繫客服</a>
          </div>
        </div>
        <div class="mt-[25px] w-full">
          <img :src="logoAuth" class="img-logo w-[141px]" alt="" />
          <!-- <p class="mt-[20px] text-lg">
            眾安基金，您贏未來
          </p> -->
        </div>
        <div>
          <RouterView />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bg-main {
  background-image: linear-gradient(180deg, #fff 0%, #fff 100%);
}
.img-logo{
  display: block;
  margin: auto;
}
</style>
