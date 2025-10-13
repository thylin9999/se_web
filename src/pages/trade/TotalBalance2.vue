<script lang="ts" setup>
// import userBalance from '~/assets/images/user/img_wallet.png'
import bg from '~/assets/images/trade/balance_bg.png'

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
  <div :style="{ background: `url(${bg}) no-repeat`, backgroundSize: '100%' }">
    <van-nav-bar
      v-if="ifFlag"
      left-arrow
      :title="title"
      @click-left="goBack"
    />
    <div class="h-[120px] w-[50%] flex items-center rounded-2">
      <div class="w-[100%] flex flex-col px-[20px]">
        <div class="w-[100%] text-center text-[16px] text-[18px] line-height-[20px] text-[#773F60]" :class="noimg ? 'text-[#773F60]' : 'text-[#773F60]'">
          帳戶餘額（¥）
        </div>
        <div class="mt-[5px] w-[100%] text-center text-[20px] text-[36px] text-[#C7162E]" :class="noimg ? 'text-[#C7162E]' : 'text-[#C7162E]'">
          {{ formatAmount(user.balance, 2) }}
        </div>
      </div>
      <!--    <img v-if="!noimg" :src="userBalance" alt="" class="h-[70px]" /> -->
    </div>
  </div>
</template>

<style lang="scss" scoped>
</style>
