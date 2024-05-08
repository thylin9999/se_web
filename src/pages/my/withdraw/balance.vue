<script setup lang="ts">
import headerBg from '~/assets/images/trade/header_bg.png'

const user = useUserStore()
</script>

<template>
  <div class="b-box relative mt-[4px] h-[190px] w-full bg-white" :style="{ backgroundImage: `url(${headerBg})` }">
    <div class="balance-box bottom-[18px] z-[10] h-[100px] w-[90%] p-[20px] absolute-row-center">
      <p class="text-md text-[#917350]">
        資產總額(¥)
      </p>
      <p class="mt-[12px] w-full text-nowrap-ellipsis text-xl font-500 text-[#fff]">
        {{ formatAmount(user.balance) }}
      </p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.balance-box{
  //background-position: top right;
  //background-size: 40% ;
  //background-repeat: no-repeat;
  //background-image: linear-gradient(180deg, #F5F5F5 0%, #FFFFFF 100%);
  //box-shadow: 0 2px 4px 0 rgba(102,72,10,0.40);
  //border-radius: 10px;
}

.b-box{
    background-repeat: no-repeat;
    background-size: 100% 100%;
    background-position: center;
}
</style>
