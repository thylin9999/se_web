<script setup lang="ts">
import swiper from '../swiper/index.vue'
import headerTitle from './headerTitle.vue'
import categoryNav from './categoryNav.vue'
import quickWalletNav from './quickWalletNav.vue'
import newsTicker from './newsTicker.vue'
import hotContracts from './hotContracts.vue'
import trustFooter from './trustFooter.vue'
</script>

<template>
  <div class="home-page">
    <headerTitle />
    <swiper />
    <div class="home-nav-panel">
      <categoryNav />
      <div class="home-nav-panel__divider"></div>
      <quickWalletNav />
    </div>
    <newsTicker />
    <trustFooter />
    <hotContracts />
  </div>
</template>

<style lang="scss" scoped>
.home-page {
  min-height: 100%;
  padding-bottom: 10px;
  background: #f5f6f8;
}

.home-nav-panel {
  margin: 6px 15px 0;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(255, 102, 0, 0.06);
  overflow: hidden;

  &__divider {
    height: 1px;
    margin: 0 16px;
    background: #f2f2f2;
  }
}
</style>
