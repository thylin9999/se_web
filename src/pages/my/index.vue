<script setup lang="ts">
import info from './info.vue'
import info2 from './info2.vue'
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
  <div class="main-page-bg-b bg-flip-vertical h-[100vh]">
    <info />
    <walletNav class="my-[10px] w-full px-[15px]" />
    <info2 />
    <oftenNav />
  </div>
</template>

<style scoped></style>
