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
  <div class="m-auto h-[64px] w-[94%] flex items-center justify-between rounded-15 bg-[#fff] pl-[15px]">
    <div class="flex flex-col px-[20px]">
      <span class="text-[16px] line-height-[20px]" :class="noimg ? 'text-[#333]' : 'text-[#333]'">資產總額（¥）</span>
      <span class="mt-[5px] text-[20px]" :class="noimg ? 'text-[#996600]' : 'text-[#996600]'">{{ formatAmount(user.balance, 2) }}</span>
    </div>
    <img v-if="!noimg" :src="userBalance" alt="" class="h-[70px]" />
  </div>
</template>

<style lang="scss" scoped>
</style>
