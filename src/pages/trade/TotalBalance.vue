<script lang="ts" setup>
import balanceBg from '~/assets/images/icons/balance.png'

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
    :style="{backgroundImage: `url( ${balanceBg} )` }"
    class="box m-auto h-[98px] w-[335px] bg-cover pt-[20px]"
  >
    <div class="flex flex-col pl-[10px]">
      <span class="text-md font-medium line-height-[15px] text-[#fff]">資產總額（¥）</span>
      <span class="mt-[15px] text-[22px] text-white">{{ formatAmount(user.balance, 2) }}</span>
    </div>
<!--    <img class="relative z-1 mt-15px w-[120px]" :src="balanceBg" alt="" />-->
  </div>
</template>

<style lang="scss" scoped>
.box{
  //background-image: radial-gradient(circle at 40% 18%, #F62D2D 0%, #FE7272 98%);
  border: 1px solid #FFCCCC;
  border-radius: 8px;
  position: relative;
  img{
    width: 100px;
    position:absolute;
    right: 0;
    top: 0;
  }
}
</style>
