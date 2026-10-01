<script setup lang="ts">
import bankCard from './bankCard.vue'
import numberCard from './numberCard.vue'
import hkCard from './hkCard.vue'

const { t } = useI18n()
const route = useRoute()
const { id } = route.query as any
</script>

<template>
  <div class="wallet-page h-full w-full">
    <NavBar :title="t('my.personalWallet')" />
    <div class="w-full">
      <van-tabs v-model:active="id" color="#FF6600" title-active-color="#FF6600" line-width="28px">
        <van-tab :title="t('my.unionpay')">
          <bankCard />
        </van-tab>
        <van-tab :title="t('my.cryptoWallet')">
          <numberCard />
        </van-tab>
        <van-tab :title="t('my.hkAccount')">
          <hkCard />
        </van-tab>
      </van-tabs>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wallet-page {
  min-height: 100%;
  background: #FFF7F0;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF6600 !important;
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
    background: #FF6600 !important;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
