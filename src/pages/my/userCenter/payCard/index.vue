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
      <van-tabs v-model:active="id" color="#003087" title-active-color="#003087" line-width="28px">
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
  background: #F6F4EE;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #003087 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }

  .van-tabs__nav {
    background: #fff;
  }

  .van-tab {
    color: #999;
    font-size: 15px;
  }

  .van-tabs__line {
    background: #003087 !important;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
