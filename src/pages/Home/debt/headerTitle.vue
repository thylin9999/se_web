<script setup lang="ts">
import headerTitle from '~/assets/images/icons/logo-center.png'

const user = useUserStore()
</script>

<template>
  <div class="flex-between-center px-[10px] py-[14px]">
    <div class="flex flex-center text-lg text-[#917350]">
      <img :src="headerTitle" class="h-[40px]" alt="" />
      <div class="p-[4px] text-[22px] text-[#fff]">
        星展理財
      </div>
    </div>
    <div>
      <div v-if="userToken.getToken()" class="flex-center">
        <span class="mr-[4px] text-md text-white">{{ user.userInfo.username }}</span>
        <UserAvatar
          round
          class="h-[30px] w-[30px] flex-1"
          :src="user.userInfo.url_img"
        />
      </div>
      <div v-else class="flex-center rounded-[16px] bg-white p-[8px] text-primary">
        <router-link to="/auth/login" class="mx-[4px] text-base text-[#FB5D5D] text-primary no-underline">
          登錄
        </router-link>
        <span>/</span>
        <router-link to="/auth/register" class="mx-[4px] text-base text-[#FB5D5D] text-primary no-underline">
          註冊
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
