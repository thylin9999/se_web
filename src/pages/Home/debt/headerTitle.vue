<script setup lang="ts">
const user = useUserStore()
</script>

<template>
  <div class="flex-between-center px-[10px] py-[14px]">
    <!-- <img :src="headerTitle" class="w-[140px]" alt="" /> -->
    <div class="flex-col-center text-lg text-[#917350]">
      <span>SupremeGold</span>
      <span class="mt-[5px] text-base">顯卓理財</span>
    </div>
    <div>
      <div v-if="userToken.getToken()" class="flex-center">
        <span class="mr-[4px] text-md text-[#917350]">{{ user.userInfo.username }}</span>
        <UserAvatar
          round
          class="h-[30px] w-[30px] flex-1"
          :src="user.userInfo.url_img"
        />
      </div>
      <div v-else class="flex-center rounded-[16px] bg-white p-[8px] text-primary">
        <router-link to="/auth/login" class="mx-[4px] text-base text-[#7e5400] text-primary no-underline">
          登錄
        </router-link>
        <span>/</span>
        <router-link to="/auth/register" class="mx-[4px] text-base text-[#7e5400] text-primary no-underline">
          註冊
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
