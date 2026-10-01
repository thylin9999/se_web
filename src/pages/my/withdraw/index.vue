<script setup lang="ts">
import { showConfirmDialog } from 'vant'

import bankCard from './bankCard/index.vue'
import hkBankCard from './hkBankCard/index.vue'
import numberCard from './numberCard/index.vue'
import iconRecord from '~/assets/images/icons/icon_record_sh.png'

const { t } = useI18n()

const active = ref(0)
const router = useRouter()
const state = reactive({
  wallet_id: '',
})

function toPage(path: string) {
  router.push(path)
}

watch(active, (newValue) => {
  if (newValue === 0 || newValue === 2) {
    getCard().then((res) => {
      let bolCard = false
      let bolHKB = false
      if (res.code === 200) {
        res.data?.data.forEach((item) => {
          if (item.type == 1)
            bolCard = true
          if (item.type == 2)
            bolHKB = true
        })
        if ((newValue === 0 && !bolCard) || (newValue === 2 && !bolHKB)) {
          showConfirmDialog({
            title: t('common.tip'),
            message: newValue === 2 ? t('withdraw.bindHk') : t('withdraw.bindUnionpay'),
            className: 'app-dialog',
            confirmButtonText: t('common.goBind'),
          }).then((_) => {
            router.push(`/my/userCenter/payCard?id=${newValue}`)
          })
        }
        else {
          state.wallet_id = res.data?.data[0]?.id
        }
      }
    })
  }
  if (newValue === 1) {
    getWallet().then((res) => {
      if (res.code === 200 && res.data?.items?.length === 0) {
        showConfirmDialog({
          title: t('common.tip'),
          message: t('withdraw.bindCrypto'),
          className: 'app-dialog',
          confirmButtonText: t('common.confirm'),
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
  <div class="withdraw-page w-full">
    <NavBar :title="t('withdraw.title')">
      <img class="record-icon" :src="iconRecord" :alt="t('record.withdraw')" @click="toPage('/my/withdrawRecord')" />
    </NavBar>

    <van-tabs v-model:active="active" class="withdraw-tabs">
      <van-tab :title="t('my.unionpay')">
        <bankCard :card_id="state.wallet_id" />
      </van-tab>
      <van-tab :title="t('my.cryptoWallet')">
        <numberCard :wallet_id="state.wallet_id" />
      </van-tab>
      <van-tab :title="t('my.hkAccount')">
        <hkBankCard :card_id="state.wallet_id" />
      </van-tab>
    </van-tabs>
  </div>
</template>

<style scoped lang="scss">
.withdraw-page {
  min-height: 100%;
  background: #FFF7F0;
}

.record-icon {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF9955 !important;
  }

  .van-nav-bar__title {
    color: #333;
    font-weight: 600;
  }

  .withdraw-tabs {
    .van-tabs__wrap {
      background: #fff;
      box-shadow: 0 2px 8px rgba(255, 102, 0, 0.05);
    }

    .van-tab {
      color: #999;
      font-size: 15px;
    }

    .van-tab--active {
      color: #E07A3A;
      font-weight: 600;
    }

    .van-tabs__line {
      background: #FF9955;
      width: 28px !important;
      height: 3px;
      border-radius: 2px;
    }
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
