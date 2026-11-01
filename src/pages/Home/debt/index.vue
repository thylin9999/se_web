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
    <div class="home-hero">
      <headerTitle />
      <div class="home-hero__copy">
        <p class="home-hero__eyebrow">
          Making life brighter
        </p>
        <h2>讓每一筆決策，都更有底氣</h2>
        <p class="home-hero__desc">
          金屬 · 外匯 · 7×24 小時 T+0
        </p>
      </div>
      <swiper />
    </div>

    <div class="home-sheet">
      <quickWalletNav />
      <categoryNav />
      <newsTicker />
      <trustFooter />
      <hotContracts />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home-page {
  min-height: 100%;
  padding-bottom: 12px;
  background: #F6F4EE;
}

.home-hero {
  padding-bottom: 18px;
  background:
    radial-gradient(circle at 88% -10%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(165deg, #003087 0%, #0047AB 52%, #00256A 100%);
}

.home-hero__copy {
  padding: 18px 18px 14px;
  color: #fff;
}

.home-hero__eyebrow {
  margin: 0;
  color: #FFC20E;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
}

.home-hero__copy h2 {
  margin: 8px 0 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.5px;
}

.home-hero__desc {
  margin: 8px 0 0;
  color: rgba(255, 255, 255, 0.78);
  font-size: 12px;
  letter-spacing: 0.4px;
}

.home-sheet {
  position: relative;
  z-index: 1;
  margin-top: -6px;
}
</style>
