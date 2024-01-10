<script setup lang="ts">
import bankCard from './bankCard.vue'
import numberCard from './numberCard.vue'
import backArrow from '~/assets/images/icons/back_arrow.png'
import hkCard from './hkCard.vue'
const router = useRouter()
const route = useRoute()
const { id } = route.query as any

function toBack() {
  router.go(-1)
}
</script>

<template>
  <div class="position-relative h-full w-full">
    <img class="back-arrow position-absolute h-[18px] w-[10px]" :src="backArrow" alt="" @click="toBack" />
    <van-tabs
      v-model:active="id" class="small-center-tab" color="#ff5500" title-active-color="#333"
      title-inactive-color="#9F9F9F" line-width="24" line-height="6"
    >
      <van-tab title="银行卡">
        <bankCard />
      </van-tab>
      <van-tab title="数字钱包">
        <numberCard />
      </van-tab>
      <van-tab title="香港卡">
        <hkCard />
      </van-tab>
    </van-tabs>
  </div>
</template>

<style lang="scss" scoped>
.back-arrow {
  left: 10px;
  top: 13px;
  z-index: 5;
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
