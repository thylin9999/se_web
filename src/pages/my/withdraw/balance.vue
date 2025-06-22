<script setup lang="ts">
import TotalBalance from '~/pages/trade/TotalBalance.vue'

const user = useUserStore()
</script>

<template>
  <div class="p-[10px]">
    <TotalBalance :noimg="false" />
  </div>

<!--  <div -->
<!--    class="balance-box relative m-auto mt-[20px] h-[120px] w-[90%] shadow-base" -->
<!--    :style="{ backgroundImage: `url(${tradeBalance})` }" -->
<!--  > -->
<!--    <div class="balance bottom-[18px] z-[10] h-[100px] w-[100%] p-[20px] absolute-row-center"> -->
<!--      <p class="text-md text-[#fff]"> -->
<!--        資產總額(¥) -->
<!--      </p> -->
<!--      <p class="mt-[12px] w-full text-nowrap-ellipsis text-xl font-500 text-[#fff]"> -->
<!--        {{ formatAmount(user.balance) }} -->
<!--      </p> -->
<!--    </div> -->
<!--  </div> -->
</template>

<style scoped lang="scss">
.balance-box {
  background-size: 100% 100%;
  background-repeat: no-repeat;
  box-shadow: 0 2px 4px 0 rgba(102, 72, 10, 0.40);
  border-radius: 10px;
}
</style>
