<script setup lang="ts">
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import detailBtnVue from './detailBtn.vue'

// import walletNav from './walletNav.vue'
</script>

<template>
  <div class="bg-header-home w-full pb-[164px]">
    <div
      class="w-full bg-top-cover pb-[20px]"
    >
      <!--顶部 登陆注册  用户名  -->
      <headerTitle />
      <!--四个icon  立即存入等-->
      <detailBtnVue />
    </div>
    <tradeNav />
    <!-- <walletNav /> -->
  </div>
</template>
