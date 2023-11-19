<script setup lang="ts">
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import detailBtnVue from './detailBtn.vue'
import walletNav from './walletNav.vue'
</script>

<template>
  <div class="w-full bg-white">
    <div
      class="header-bg h-[230px] w-full bg-top-cover"
    >
      <headerTitle />
      <tradeNav />
      <detailBtnVue />
    </div>
    <walletNav />
  </div>
</template>

<style lang="scss" scoped>
.header-bg {
  background-image: linear-gradient(180deg, #FFF5F5 48%, #FECCCC 100%);
}
</style>
