<script lang="ts" setup>
import userBalance from '~/assets/images/user/user_balance.png'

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
    class="m-auto h-[98px] w-[345px] bg-cover pl-[15px] pt-[20px]"
    :style="{ backgroundImage: `url(${userBalance})`, backgroundPosition: 'center' }"
  >
    <div class="flex flex-col">
      <span class="text-md font-medium line-height-[15px]">資產總額</span>
      <span class="mt-[15px] text-[28px] font-600 text-assist3">{{ formatAmount(user.balance, 2) }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
