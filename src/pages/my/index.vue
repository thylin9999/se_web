<script setup lang="ts">
import info from './info.vue'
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
    <info />
    <div class="w-full px-[16px]">
      <oftenNav class="mt-[14px]" />
    </div>
  </div>
</template>

<style scoped>
.my-page {
  min-height: 100vh;
  padding-bottom: 20px;
  background: #FFF7F0;
}
</style>
