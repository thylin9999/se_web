<script lang="ts" setup>
import userBalance from '~/assets/images/user/img_wallet.png'
// import bg from '~/assets/images/trade/balance_bg.png'

const props = defineProps({
  noimg: String,
  title: String,
  ifFlag: Boolean,
})
const { fetchGetUserBalance } = useGlobalData()
const user = useUserStore()
const timer = ref()
async function getBalance() {
  timer.value = setInterval(() => {
    fetchGetUserBalance()
  }, 3000)
}
const router = useRouter()
function goBack() {
  router.back()
}
onMounted(() => {
  getBalance()
})
onUnmounted(() => {
  clearInterval(timer.value)
})
</script>

<template>
<!--  <div :style="{ background: `url(${bg}) no-repeat`, backgroundSize: '100%' }">-->
  <div class="bg-[#C7162E]">
<!--    <van-nav-bar-->
<!--      v-if="ifFlag"-->
<!--      left-arrow-->
<!--      :title="title"-->
<!--      @click-left="goBack"-->
<!--    />-->
    <div class="top-box">
      <span class="relative display-block w-full py-[20px] pl-[10px] text-[20px]  text-[#fff]">交易中心</span>
      <!--              <div class="mx-[0px] border-white">-->
      <!--                <TotalBalance  />-->
      <!--              </div>-->
    </div>
    <div class="h-[120px] w-[90%] m-auto px-[10px] flex items-center bg-trade com-shadow mt-[10px] rounded-t-2">
      <div class="w-[100%] flex flex-col">
        <div class="w-[100%] text-left text-[18px] line-height-[20px] text-[#000]" :class="noimg ? 'text-[#773F60]' : 'text-[#773F60]'">
          帳戶餘額（¥）
        </div>
        <div class="mt-[5px] w-[100%] text-left text-[20px] text-[#C7162E]" :class="noimg ? 'text-[#C7162E]' : 'text-[#C7162E]'">
          {{ formatAmount(user.balance, 2) }}
        </div>
      </div>
      <img v-if="!noimg" :src="userBalance" alt="" class="h-[100px]" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
</style>
