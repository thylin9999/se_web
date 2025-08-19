<script lang="ts" setup>
// import userBalance from '~/assets/images/user/img_wallet.png'
import bg from '~/assets/images/user/balance_bg.png'
const props = defineProps({
  noimg: String,
})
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
  <div class="m-auto h-[120px] w-[94%] flex items-center justify-between rounded-2" :style="{ background: `url(${bg}) no-repeat`,backgroundSize: '100%' }">
    <div class="flex flex-col px-[20px] w-[100%]">
      <div class="text-[16px] line-height-[20px] w-[100%] text-center text-[18px] text-[#fff]" :class="noimg ? 'text-[#333]' : 'text-[#333]'">帳戶餘額（¥）</div>
      <div class="mt-[5px] text-[20px]  w-[100%] text-center text-[36px] text-[#fff]" :class="noimg ? 'text-[#996600]' : 'text-[#996600]'">{{ formatAmount(user.balance, 2) }}</div>
    </div>
<!--    <img v-if="!noimg" :src="userBalance" alt="" class="h-[70px]" />-->
  </div>
</template>

<style lang="scss" scoped>
</style>
