<script setup lang="ts">
import info from './info.vue'
import walletNav from './walletNav.vue'
import oftenNav from './oftenNav.vue'

const { fetchGlobalUserInfo, fetchGetUserBalance } = useGlobalData()
const time = ref()

async function getBalance() {
  time.value = setInterval(() => {
    fetchGetUserBalance()
  }, 3000)
}

onMounted(() => {
  userToken.getToken() && fetchGlobalUserInfo()
  getBalance()
})
onUnmounted(() => {
  clearInterval(time.value)
})
</script>

<template>
  <div class="my-page">
    <div class="my-hero">
      <info />
    </div>
    <div class="my-sheet">
      <walletNav />
      <oftenNav />
    </div>
  </div>
</template>

<style scoped>
.my-page {
  min-height: 100%;
  padding-bottom: 12px;
  background: #F6F4EE;
}

.my-hero {
  padding: 0 0 22px;
  background:
    radial-gradient(circle at 88% -10%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(165deg, #003087 0%, #0047AB 52%, #00256A 100%);
}

.my-sheet {
  position: relative;
  z-index: 1;
  margin-top: -6px;
}
</style>
