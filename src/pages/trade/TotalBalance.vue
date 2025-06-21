<script lang="ts" setup>
import userBalance from '~/assets/images/user/img_wallet.png'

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
  <div class="m-auto h-[98px] w-[94%] rounded-15 bg-[#fff] bg-cover pl-[15px] pt-[10px]">
    <div class="flex flex-col px-[20px]">
      <span class="text-lg font-medium line-height-[30px]" :class="noimg ? 'text-[#333]' : 'text-[#333]'">資產總額（¥）</span>
      <span class="mt-[5px] text-2xl font-500" :class="noimg ? 'text-[#996600]' : 'text-[#996600]'">{{ formatAmount(user.balance, 2) }}</span>
    </div>
    <img v-if="!noimg" :src="userBalance" alt="" class="absolute right-2 top-0px w-[85px]" />
  </div>
</template>

<style lang="scss" scoped>
</style>
