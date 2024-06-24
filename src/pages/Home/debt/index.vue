<script setup lang="ts">
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import detailBtnVue from './detailBtn.vue'
import walletNav from './walletNav.vue'
</script>

<template>
  <div class="header-bg top-box w-full flex flex-col bg-white">
    <div
      class="h-[65px] w-full bg-top-cover"
    >
      <detailBtnVue />
    </div>
    <tradeNav />
    <headerTitle />
    <walletNav />
  </div>
</template>

<style lang="scss" scoped>
.header-bg {
  //background-image: linear-gradient(90deg, rgba(255, 140, 62, 1) 0%,rgba(255, 85, 69, 1) 43%, rgba(254, 77, 78, 1) 100%);
  //height: 90%;
  position: relative;
}

.top-box {
  position: relative;
}

.top-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 90%;
  background-image: linear-gradient(90deg, rgba(255, 140, 62, 1) 0%, rgba(255, 85, 69, 1) 43%, rgba(254, 77, 78, 1) 100%);
  //z-index: 1;
}
</style>
