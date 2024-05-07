<script lang="ts" setup>
import userBalance from '~/assets/images/user/img_wallet.png'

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
    class="box m-auto h-[98px] w-[335px] bg-cover pt-[20px]"
  >
    <div class="flex flex-col pt-[15px]">
      <span class="text-md font-medium text-[#917350] line-height-[15px]">資產總額（¥）</span>
      <span class="mt-[15px] text-[22px] font-500 text-white">{{ formatAmount(user.balance, 2) }}</span>
    </div>
    <!-- <img :src="userBalance" alt="" /> -->
  </div>
</template>

<style lang="scss" scoped>
.box{
  color: #333;
  // background-color: #fff;
  border-radius: 10px 10px  0 0 ;
  position: relative;
  img{
    width: 145px;
    position:absolute;
    right: 0;
    top: 0;
  }
}
</style>
