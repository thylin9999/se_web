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
  <div class="bg-flip-vertical h-[100vh] bg-[#fff]">
    <info />
    <div class="w-full px-[15px]">
      <walletNav class="my-[10px] w-full border border-[#FBF1EA] rounded-2 border-solid bg-[#fff] px-[15px]" />
      <oftenNav />
    </div>
  </div>
</template>

<style scoped></style>
