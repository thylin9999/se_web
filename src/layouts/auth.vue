<script setup lang="ts">
import brandLogo from '~/assets/images/app/logo_notext.png'

const router = useRouter()
function closePage() {
  router.back()
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-header">
      <img :src="brandLogo" class="auth-watermark" alt="" />
      <div class="auth-nav">
        <div
          i-carbon:chevron-left
          class="cursor-pointer text-[24px] text-white"
          @click="closePage"
        ></div>
        <ApiLineSwitch class="auth-line-switch" />
      </div>
      <div class="auth-copy">
        <h1>永明，從這裡開始</h1>
        <p>Making life brighter</p>
      </div>
    </div>

    <div class="auth-card hide-scrollbar">
      <RouterView />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.auth-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at 88% -10%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(165deg, #003087 0%, #0047AB 52%, #00256A 100%);
  font-size: 14px;
}

.auth-header {
  position: relative;
  flex: 0 0 auto;
  padding: 12px 20px 48px;
  overflow: hidden;
}

.auth-watermark {
  position: absolute;
  right: -20px;
  top: -10px;
  width: 180px;
  height: 180px;
  object-fit: contain;
  opacity: 0.28;
  pointer-events: none;
  user-select: none;
}

.auth-nav {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
}

.auth-copy {
  position: relative;
  z-index: 2;
  padding: 18px 4px 0;

  h1 {
    margin: 0;
    color: #fff;
    font-size: 26px;
    font-weight: 700;
    line-height: 1.3;
  }

  p {
    margin: 10px 0 0;
    color: rgba(255, 255, 255, 0.92);
    font-size: 13px;
  }
}

.auth-card {
  position: relative;
  z-index: 3;
  flex: 1;
  margin-top: -20px;
  padding: 8px 24px 24px;
  overflow: auto;
  background: #F6F4EE;
  border-radius: 24px 24px 0 0;
}

.hide-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

:deep(.auth-line-switch .switch-btn) {
  background: rgba(255, 255, 255, 0.18);
  border-color: rgba(255, 255, 255, 0.28);
  box-shadow: none;
  color: #fff;
}

:deep(.auth-line-switch .switch-icon) {
  color: #fff;
}

:deep(input::placeholder) {
  color: #c8c8c8;
}
</style>
