<script setup lang="ts">
import info from './info.vue'
import oftenNav from './oftenNav.vue'
import walletNav from './walletNav.vue'

const { fetchGlobalUserInfo, fetchGetUserBalance } = useGlobalData()
const time = ref()

async function getBalance() {
  time.value = setInterval(() => {
    fetchGetUserBalance()
  }, 5000)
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
  <div>
    <info />
    <walletNav />
    <div class="mt-[10px] w-full px-[15px]">
      <oftenNav />
    </div>
  </div>
</template>

<style scoped></style>
