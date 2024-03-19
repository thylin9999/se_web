<script setup lang="ts">
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import detailBtnVue from './detailBtn.vue'
import walletNav from './walletNav.vue'
</script>

<template>
  <div class="w-full bg-white header-bg">
    <div
      class="h-[110px] w-full bg-top-cover"
    >
      <headerTitle />
      <detailBtnVue />
    </div>
    <tradeNav />
    <walletNav />
  </div>
</template>

<style lang="scss" scoped>
.header-bg {
  background-image: linear-gradient(180deg, #D0B98F 48%, #AA905B 100%);
}
</style>
