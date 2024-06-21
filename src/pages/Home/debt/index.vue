<script setup lang="ts">
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import detailBtnVue from './detailBtn.vue'
import walletNav from './walletNav.vue'
</script>

<template>
  <div class="header-bg top-box w-full bg-white">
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
  background-image: linear-gradient(180deg, #D0B98F 48%, #AA905B 100%);
}

.top-box {
  position: relative;
}

.top-box::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 16%;
  background-color: red;
}
</style>
