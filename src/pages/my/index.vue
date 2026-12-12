<script setup lang="ts">
import info from './info.vue'
import oftenNav from './oftenNav.vue'
import walletNav from './walletNav.vue'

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
  <div class="sp-my">
    <info />
    <div class="sp-my__sheet">
      <walletNav sheet-mode />
      <oftenNav />
    </div>
  </div>
</template>

<style scoped lang="scss">
.sp-my {
  width: 100%;
  max-width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  padding-bottom: 20px;
  background: #F3F4F6;

  &__sheet {
    position: relative;
    width: 100%;
    margin-top: -6px;
    overflow: hidden;
    background: #fff;
    border-top: 4px solid #1C1C1C;
  }
}
</style>
