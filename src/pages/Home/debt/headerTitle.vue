<script setup lang="ts">
import headerTitle from '~/assets/images/home/header_title.png'

// import logoicon from '~/assets/images/home/logoicon.png'

// const user = useUserStore()
</script>

<template>
  <div class="z-10 flex-between-center items-center px-[10px] py-[20px]" :class="{ 'py-[20px]': userToken.getToken() }">
    <div style="display:flex">
      <img :src="headerTitle" class="h-[34px]" alt="" />
      <!--      <div style="display: flex;align-items: center;padding: 0 10px;color: #fff">富邦理財</div> -->
    </div>
    <div>
      <div
        v-if="!userToken.getToken()"
        style="border: 1px solid #fff"
        class="fs-[12px] mt-[10px] h-[30px] rounded-5 pl-[10px] pr-[10px] lh-[30px] text-[#fff]"
      >
        <router-link to="/auth/login" class="mx-[4px] text-base lh-[20px] text-[#fff] no-underline">
          登錄
        </router-link>
        <span>/</span>
        <router-link to="/auth/register" class="mx-[4px] text-base text-[#fff] no-underline">
          註冊
        </router-link>
      </div>
      <div v-if="userToken.getToken()" class="flex-center">
        <!--        <span class="mr-[4px] text-md text-[#fafafa] text-[#0099E6]">{{ user.userInfo.username }}</span> -->
        <!--        <UserAvatar -->
        <!--          round -->
        <!--          class="h-[30px] w-[30px] flex-1" -->
        <!--          :src="user.userInfo.url_img" -->
        <!--        /> -->
      </div>
      <div v-else class="flex-center rounded-[16px] p-[8px] text-[#0099E6]">
        <!--        <img :src="logoicon" class="w-[100px]" alt="" /> -->
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
