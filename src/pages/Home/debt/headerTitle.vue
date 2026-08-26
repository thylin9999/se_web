<script setup lang="ts">
import brandLogo from '~/assets/images/app/logo_notext.png'
</script>

<template>
  <div class="z-10 flex-between-center px-[10px] py-[30px]" :class="{ 'py-[20px]': userToken.getToken() }">
    <div class="flex-center">
      <img :src="brandLogo" class="h-[36px] w-[36px] object-contain" alt="富融" />
      <span class="ml-[8px] text-[18px] font-700 text-[#222]">富融</span>
    </div>

    <div class="flex items-center gap-[8px]">
      <ApiLineSwitch />
      <template v-if="!userToken.getToken()">
        <div class="fs-[12px] h-[30px] rounded-5 bg-[#FF6600] pl-[10px] pr-[10px] lh-[30px] text-[#fff]">
          <router-link to="/auth/login" class="mx-[4px] text-base lh-[20px] text-[#fff] no-underline">
            登錄
          </router-link>
          <span class="text-[#fff]">/</span>
          <router-link to="/auth/register" class="mx-[4px] text-base text-[#fff] no-underline">
            註冊
          </router-link>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
</style>
