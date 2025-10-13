<script setup lang="ts">
// const bg = ref('background: linear-gradient(to bottom, #FFD9B3 0%, #FFFFFF 30%, #FFFFFF 100%)')
// import logo_txt from '~/assets/images/auth/logo_auth.png'

const router = useRouter()
function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="h-full w-full text-base text-dzPrimary">
    <div class="relative min-h-full w-full overflow-auto overflow-hidden">
      <div class="w-full">
        <div
          class="left-0 right-0 z-[9] h-[50px] w-full flex-between-center pl-[6px] pr-[10px] text-white"
        >
          <div class="flex-center" @click="goHome">
            <div i-carbon:chevron-left class="text-xl font-500 text-[#333]"></div>
            <div class="text-[#333]">
              返回主頁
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
<!--        <div class="w-full flex pt-[30px]">-->
<!--          <img class="ml-[20px] h-[30px]" :src="logo_txt" alt="" />-->
<!--        </div>-->
        <div class="mt-[40px] font-bold pl-[20px] text-[24px] text-[#292A2C]">
          歡迎使用永隆財富
        </div>
        <div class="mt-[20px] pl-[20px] text-[14px] text-[#5C5C5CE5]">
          讓您的資產實現最大價值
        </div>
      </div>
      <div class="hide-scrollbar absolute top-160px ml-[0%] h-[100%] w-[100%] overflow-auto">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.hide-scrollbar {
  scrollbar-width: none;      /* Firefox */
  -ms-overflow-style: none;   /* IE 10+ */
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;              /* Chrome, Safari, Edge */
}
</style>
