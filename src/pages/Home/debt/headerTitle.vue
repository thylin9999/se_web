<script setup lang="ts">
import headerTitle from '~/assets/images/app/logo_text_white.png'
</script>

<template>
  <div class="z-10 flex-between-center px-[10px] py-[30px]" :class="{ 'py-[20px]': userToken.getToken() }">
    <div class="flex-col-center">
      <img :src="headerTitle" class="h-[30px]" alt="" />
    </div>

    <div class="flex items-center gap-[8px]">
      <ApiLineSwitch />
      <template v-if="!userToken.getToken()">
        <div class="fs-[12px] h-[30px] rounded-5 bg-[#2563eb] pl-[10px] pr-[10px] lh-[30px] text-[#fff]">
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
