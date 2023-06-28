<script setup lang="ts">
import tradeBalanceDown from '~/assets/images/user/trade_balance_down.png'
import tradeBalance from '~/assets/images/user/balance_produce.png'

const user = useUserStore()
</script>

<template>
  <div class="relative mt-[20px] h-[120px] w-full bg-white">
    <div
      :style="{ backgroundImage: `url(${tradeBalance})` }"
      class="bg bottom-[15px] z-[10] h-[98px] w-[258px] bg-white bg-center-cover p-[20px] shadow-base absolute-row-center"
    >
      <p class="text-md">
        资产总额
      </p>
      <p class="mt-[12px] w-full text-nowrap-ellipsis text-xl font-500 text-assist3">
        {{ formatMoney1(user.balance.toFixed(2)) }}
      </p>
    </div>
    <img :src="tradeBalanceDown" class="bottom-[5px] z-[9] w-[340px] absolute-row-center" alt="" />
  </div>
</template>

<style lang="scss" scoped>
.bg {
  box-shadow: 0 -2px 8px 0 rgba(0, 0, 0, 0.02);
  border-radius: 8px 8px 0 0;
}
</style>
