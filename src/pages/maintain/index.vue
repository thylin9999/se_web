<script setup lang="ts">
import brandLogo from '~/assets/images/app/logo_text_white.png'

const router = useRouter()

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="maintain">
    <div class="maintain__orb maintain__orb--a"></div>
    <div class="maintain__orb maintain__orb--b"></div>
    <div class="maintain__orb maintain__orb--c"></div>

    <div class="maintain__inner">
      <img :src="brandLogo" class="maintain__logo" alt="永明金融" />
      <p class="maintain__tag">
        Making life brighter
      </p>
      <span class="maintain__badge">系統維護</span>
      <h1>服務暫時暫停</h1>
      <p class="maintain__desc">
        我們正在進行系統升級與優化，暫時無法提供下載與部分服務。請稍後再試，不便之處敬請見諒。
      </p>
      <button type="button" class="maintain__btn" @click="goHome">
        返回主頁
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.maintain {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  background: linear-gradient(165deg, #003087 0%, #0047AB 48%, #00256A 100%);
}

.maintain__orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  background: radial-gradient(circle, rgba(255, 194, 14, 0.22) 0%, rgba(255, 194, 14, 0) 70%);

  &--a {
    top: -80px;
    right: -60px;
    width: 240px;
    height: 240px;
  }

  &--b {
    bottom: 40px;
    left: -90px;
    width: 280px;
    height: 280px;
    opacity: 0.7;
  }

  &--c {
    top: 32%;
    left: 16%;
    width: 90px;
    height: 90px;
    opacity: 0.45;
  }
}

.maintain__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 32px;
  text-align: center;
}

.maintain__logo {
  display: block;
  width: min(72vw, 240px);
  height: auto;
}

.maintain__tag {
  margin: 14px 0 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 13px;
  letter-spacing: 1px;
}

.maintain__badge {
  display: inline-block;
  margin-top: 28px;
  padding: 4px 12px;
  color: #003087;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.6px;
  background: #FFC20E;
  border-radius: 999px;
}

.maintain h1 {
  margin: 16px 0 0;
  color: #fff;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 1px;
}

.maintain__desc {
  max-width: 280px;
  margin: 12px 0 0;
  color: rgba(255, 255, 255, 0.78);
  font-size: 13px;
  line-height: 1.7;
}

.maintain__btn {
  margin-top: 32px;
  min-width: 180px;
  padding: 12px 24px;
  color: #003087;
  font-size: 15px;
  font-weight: 700;
  background: #FFC20E;
  border: 0;
  border-radius: 999px;
}
</style>

<route lang="yaml">
meta:
  layout: blank
</route>
