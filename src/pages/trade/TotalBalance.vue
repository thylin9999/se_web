<script lang="ts" setup>
// import userBalance from '~/assets/images/user/img_wallet.png'

// const props = defineProps({
//   noimg: String,
// })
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
  <div class="box ba-[#fff3eb] m-auto h-[98px] w-[100%] bg-cover pl-[15px] pt-[10px]">
    <div class="flex flex-col">
      <span class="text-sm font-medium line-height-[15px]" :class="noimg ? 'text-[#999]' : 'text-[#fff]'">資產總額（¥）</span>
      <span class="mt-[15px] text-2xl font-500" :class="noimg ? 'text-[#333]' : 'text-[#fff]'">{{ formatAmount(user.balance, 2) }}</span>
    </div>
    <!--    <img v-if="!noimg" :src="userBalance" alt="" class="absolute right-0 top-30px w-[145px]" /> -->
  </div>
</template>

<style lang="scss" scoped>
</style>
