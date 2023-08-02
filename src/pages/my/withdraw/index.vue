<script setup lang="ts">
import { showConfirmDialog } from 'vant'

import bankCard from './bankCard/index.vue'
import hkBankCard from './hkBankCard/index.vue'
import numberCard from './numberCard/index.vue'

const active = ref(0)
const router = useRouter()
const state = reactive({
  wallet_id: '',
})

function goBack() {
  router.back()
}

function toPage(path: string) {
  router.push(path)
}

watch(active, (newValue) => {
  if (newValue === 0) {
    getCard().then((res) => {
      if (res.code === 200 && res.data?.data?.length === 0) {
        showConfirmDialog({
          title: '溫馨提示',
          message: '您還沒有綁定銀行卡，確定去綁定嗎？',
          className: 'app-dialog',
          confirmButtonText: '確定',
        }).then((_) => {
          router.push('/my/userCenter/payCard?id=0')
        })
      }
      else {
        state.wallet_id = res.data?.data[0]?.id
      }
    })
  }
  if (newValue === 1) {
    getWallet().then((res) => {
      if (res.code === 200 && res.data?.items?.length === 0) {
        showConfirmDialog({
          title: '溫馨提示',
          message: '您還沒有綁定數字錢包，確定去綁定嗎？',
          className: 'app-dialog',
          confirmButtonText: '確定',
        }).then((_) => {
          router.push('/my/userCenter/payCard?id=1')
        })
      }
      else {
        state.wallet_id = res.data?.items[0]?.id
      }
    })
  }
}, { immediate: true })
</script>

<template>
  <div class="w-full bg-white">
    <van-nav-bar
      title="贖回"
      left-arrow
      fixed
      @click-left="goBack"
    >
      <template #right>
        <span class="text-primary" @click="toPage('/my/withdrawRecord')">贖回記錄</span>
      </template>
    </van-nav-bar>
    <div class="w-full">
      <van-tabs v-model:active="active">
        <van-tab title="銀聯卡">
          <bankCard :card_id="state.wallet_id" />
        </van-tab>
        <van-tab title="數字錢包">
          <numberCard :wallet_id="state.wallet_id" />
        </van-tab>
        <van-tab title="香港卡">
          <hkBankCard :card_id="state.wallet_id" />
        </van-tab>
      </van-tabs>
    </div>
  </div>
</template>

<style scoped></style>

<route lang="yaml">
meta:
  layout: user
</route>
