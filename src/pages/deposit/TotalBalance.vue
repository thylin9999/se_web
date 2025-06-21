<script lang="ts" setup>
// import userBalance from '~/assets/images/user/img_wallet.png'

const { fetchGetUserBalance } = useGlobalData()
const user = useUserStore()

const timer = ref()
async function getBalance() {
  timer.value = setInterval(() => {
    fetchGetUserBalance()
  }, 3000)
}

onMounted(() => {
  getBalance()
})
onUnmounted(() => {
  clearInterval(timer.value)
})
</script>

<template>
  <div
    class="box ba-[#FCC893] m-auto h-[98px] w-[100%] bg-cover pl-[15px]"
  >
    <div class="flex flex-col pt-[10px]">
      <span class="text-base font-medium line-height-[15px] text-[#fff]">資產總額（¥）</span>
      <span class="mt-[15px] text-[22px] font-500 text-[#fff]">{{ formatAmount(user.balance, 2) }}</span>
    </div>
    <!--    <img :src="userBalance" alt="" class="absolute right-0 top-30px w-[145px]" /> -->
  </div>
</template>

<style lang="scss" scoped>
</style>
