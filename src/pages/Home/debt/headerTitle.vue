<script setup lang="ts">
import headerTitle from '~/assets/images/home/header_title.png'

// import logoicon from '~/assets/images/home/logoicon.png'

// const user = useUserStore()
</script>

<template>
  <div class="z-10 flex-between-center px-[10px] py-[20px]" :class="{ 'py-[20px]': userToken.getToken() }">
    <div class="flex-col-center">
      <img :src="headerTitle" class="w-[100px]" alt="" />
      <div v-if="!userToken.getToken()" class="fs-[12px] mt-[10px] h-[30px] rounded-5 bg-[#FFDDA9] pl-[10px] pr-[10px] lh-[30px] text-[#DD3929]">
        <router-link to="/auth/login" class="mx-[4px] text-base lh-[20px] text-[#DD3929] text-[#f8544a] no-underline">
          登錄
        </router-link>
        <span>/</span>
        <router-link to="/auth/register" class="mx-[4px] text-base text-[#DD3929] text-[#f8544a] no-underline">
          註冊
        </router-link>
      </div>
    </div>
    <div>
      <div v-if="userToken.getToken()" class="flex-center">
        <!--        <span class="mr-[4px] text-md text-[#fafafa] text-[#f8544a]">{{ user.userInfo.username }}</span> -->
        <!--        <UserAvatar -->
        <!--          round -->
        <!--          class="h-[30px] w-[30px] flex-1" -->
        <!--          :src="user.userInfo.url_img" -->
        <!--        /> -->
      </div>
      <div v-else class="flex-center rounded-[16px] p-[8px] text-[#f8544a]">
        <!--        <img :src="logoicon" class="w-[100px]" alt="" /> -->
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
