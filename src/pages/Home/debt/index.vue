<script setup lang="ts">
import Swiper from '../swiper1/index.vue'
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import detailBtnVue from './detailBtn.vue'

// import walletNav from './walletNav.vue'
</script>

<template>
  <div class="relative h-[383px] w-full pb-[164px]">
    <div
      class="relative z-10 w-full bg-top-cover pb-[20px]"
    >
      <!-- 顶部 登陆注册  用户名  -->
      <headerTitle class="relative z-10" />
      <!-- 四个icon  立即存入等 -->
      <detailBtnVue class="relative z-10" />
    </div>
    <tradeNav class="relative z-10" />
    <!-- <walletNav /> -->
    <Swiper class="swiper absolute" />
    <div>12345</div>
  </div>
</template>

<style lang="scss">
.swiper{
  top: 0;
  left: 0;
  position: absolute;
}
</style>
