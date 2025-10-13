<script setup lang="ts">
import headerTitle from '~/assets/images/app/logo_text_white.png'

// import download from '~/assets/images/app/download.png'

// const user = useUserStore()
// const router = useRouter()
// function downApp() {
//   router.push('/maintain')
// }
</script>

<template>
  <div class="z-10 flex-between-center px-[10px] py-[30px]" :class="{ 'py-[20px]': userToken.getToken() }">
    <div class="flex-col-center">
      <img :src="headerTitle" class="h-[30px]" alt="" />
    </div>
    <div>
      <div v-if="userToken.getToken()" class="flex-center">
        <!--        <span class="mr-[4px] text-md text-[#333]">{{ user.userInfo.username }}</span> -->
        <!--                <UserAvatar -->
        <!--                  round -->
        <!--                  class="h-[30px] w-[30px] flex-1" -->
        <!--                  :src="user.userInfo.url_img" -->
        <!--                /> -->
        <!--        <img class="h-[30px]" :src="download" alt="" @click="downApp" /> -->
      </div>
      <div v-else class="flex-center rounded-[16px] p-[8px] text-[#C7162E]">
      </div>
    </div>

    <div v-if="!userToken.getToken()" class="fs-[12px] mt-[10px] h-[30px] rounded-5 bg-[#C7162E] pl-[10px] pr-[10px] lh-[30px] text-[#fff]">
      <router-link to="/auth/login" class="mx-[4px] text-base lh-[20px] text-[#fff] no-underline">
        登錄
      </router-link>
      <span class="text-[#fff]">/</span>
      <router-link to="/auth/register" class="mx-[4px] text-base text-[#fff] no-underline">
        註冊
      </router-link>
    </div>
  </div>
</template>

<style scoped>

</style>
