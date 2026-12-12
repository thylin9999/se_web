<script setup lang="ts">
import bankCard from './bankCard.vue'
import numberCard from './numberCard.vue'
import hkCard from './hkCard.vue'

const route = useRoute()
const { id } = route.query as any
</script>

<template>
  <div class="wallet-page h-full w-full">
    <NavBar title="個人錢包" />
    <div class="w-full">
      <van-tabs v-model:active="id" color="#D0121A" title-active-color="#D0121A" line-width="28px">
        <van-tab title="中國銀聯">
          <bankCard />
        </van-tab>
        <van-tab title="數字錢包">
          <numberCard />
        </van-tab>
        <van-tab title="香港帳戶">
          <hkCard />
        </van-tab>
      </van-tabs>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wallet-page {
  min-height: 100%;
  background: #F3F4F6;
}

:deep(.van-tabs__nav) {
  background: #fff;
}

:deep(.van-tab) {
  color: #999;
  font-size: 15px;
}

:deep(.van-tabs__line) {
  background: #D0121A !important;
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
