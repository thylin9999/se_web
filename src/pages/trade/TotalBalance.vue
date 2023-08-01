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
  <div>
    <div
      class="m-auto h-[98px] w-[258px] bg-cover"
      :style="{ backgroundImage: `url(${userBalance})`, backgroundPosition: 'center' }"
    >
      <div class="flex flex-col pl-[20px] pt-[25px]">
        <span class="text-[18px] font-medium line-height-[15px]">資產總額</span>
        <span class="mt-[20px] text-[22px]">{{ formatMoney1(user.balance.toFixed(2)) }}</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
