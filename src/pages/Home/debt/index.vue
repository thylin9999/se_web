<script setup lang="ts">
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import detailBtnVue from './detailBtn.vue'
// import walletNav from './walletNav.vue'
</script>

<template>
  <div class="w-full bg-[#0C77B9] pb-[24px]">
    <div
      class="pb-[20px] w-full bg-top-cover"
    >
      <headerTitle />
      <detailBtnVue />
    </div>
    <tradeNav />
    <!-- <walletNav /> -->
  </div>
</template>

