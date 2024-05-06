<script setup lang="ts">
import noData from '~/assets/images/trade/no_data.png'
</script>

<template>
  <div class="mt-[20px] w-full">
    <van-empty :image="noData" description="暫無內容" />
  </div>
</template>

<style scoped>
/deep/ .van-empty__image{
    width: auto;
}
</style>
