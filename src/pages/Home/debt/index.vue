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
  <div class="sp-home">
    <headerTitle />
    <div class="sp-home__sheet">
      <quickWalletNav />
      <categoryNav />
      <swiper />
      <newsTicker />
      <trustFooter />
      <hotContracts />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.sp-home {
  width: 100%;
  max-width: 100%;
  min-height: 100%;
  overflow-x: hidden;
  background: #F3F4F6;

  &__sheet {
    position: relative;
    width: 100%;
    max-width: 100%;
    margin-top: -8px;
    overflow-x: hidden;
    background: #fff;
    border-top: 4px solid #1C1C1C;
  }
}
</style>
