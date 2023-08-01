<script lang="ts" setup>
import userBalance from '~/assets/images/user/balance_produce.png'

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
      class="m-auto h-[84px] w-[258px] bg-white bg-contain bg-no-repeat"
      :style="{ backgroundImage: `url(${userBalance})`, backgroundPosition: 'center right' }"
    >
      <div class="flex flex-col pl-[30px] pt-[10px]">
        <span class="text-[16px] font-500 lh-[16px] text-[#333]">资产总额(￥)</span>
        <span class="mt-[10px] text-[22px] font-600 lh-[22px] text-[#222]">{{ formatMoney1(user.balance.toFixed(2))
        }}</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
