<script setup lang="ts">
import tradeBalanceDown from '~/assets/images/user/trade_balance_down.png'
import tradeBalance from '~/assets/images/user/trade_balance_bg.png'

const user = useUserStore()
</script>

<template>
  <div class="relative mt-[20px] h-[120px] w-full bg-white">
    <div :style="{ backgroundImage: `url(${tradeBalance})` }" class="balance-box bottom-[18px] z-[10] h-[100px] w-[90%] p-[20px] shadow-base absolute-row-center">
      <p class="text-md">
        資產總額(¥)
      </p>
      <p class="mt-[12px] w-full text-nowrap-ellipsis text-xl font-500 text-[#996600]">
        {{ formatAmount(user.balance) }}
      </p>
    </div>
<!--    <img :src="tradeBalanceDown" class="bottom-[5px] z-[9] w-[340px] absolute-row-center" alt="" />-->
  </div>
</template>

<style scoped lang="scss">
.balance-box{
  background-position: top right;
  background-size: 40% ;
  background-repeat: no-repeat;
  background-image: linear-gradient(180deg, #F5F5F5 0%, #FFFFFF 100%);
  box-shadow: 0 2px 4px 0 rgba(102,72,10,0.40);
  border-radius: 10px;
}
</style>
