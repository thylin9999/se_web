<script setup lang="ts">
import {showConfirmDialog} from 'vant'

import bankCard from './bankCard/index.vue'
import numberCard from './numberCard/index.vue'

const active = ref(0)
const router = useRouter()
const state = reactive({
  wallet_id: '',
  card_id: '',
})

function goBack() {
  router.back()
}

function toPage(path: string) {
  router.push(path)
}

watch(active, (newValue, oldValue) => {
  if (newValue === 0) {
    getCard().then((res) => {
      console.log(res, 'asdf')
      if (res.code === 200 && res.data?.data?.length === 0) {
        showConfirmDialog({
          title: 'お知らせ',
          message: 'まだ銀行カードがバインドされていません。バインドしますか？',
          className: 'app-dialog',
          confirmButtonText: 'バインド',

        }).then((result) => {
          router.push('/my/userCenter/payCard?id=0')
        })
      } else {
        state.card_id = res.data?.data[0]?.id
      }
    })
  }
  if (newValue === 1) {
    getWallet().then((res) => {
      if (res.code === 200 && res.data?.items?.length === 0) {
        showConfirmDialog({
          title: 'お知らせ',
          message: 'まだデジタルウォレットがバインドされていません。バインドしますか？',
          className: 'app-dialog',
        }).then((result) => {
          router.push('/my/userCenter/payCard?id=1')
        })
      } else {
        state.wallet_id = res.data?.items[0]?.id
      }
    })
  }
}, {immediate: true})
</script>

<template>
  <div class="w-full bg-white">
    <van-nav-bar title="引き出し" left-arrow fixed @click-left="goBack">
      <template #right>
        <span class="text-primary" @click="toPage('/my/withdrawRecord')">引き出し履歴</span>
      </template>
    </van-nav-bar>
    <div class="w-full">
      <van-tabs v-model:active="active">
        <van-tab title="銀行カード">
          <bankCard :card_id="state.card_id"/>
        </van-tab>
        <van-tab title="デジタルウォレット">
          <numberCard :wallet_id="state.wallet_id"/>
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
