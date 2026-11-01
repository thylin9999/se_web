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
            title: '溫馨提示',
            message: newValue === 2 ? '您還沒有綁定香港帳戶，確定去綁定嗎？' : '您還沒有綁定中國銀聯，確定去綁定嗎？',
            className: 'app-dialog',
            confirmButtonText: '去綁定',
          }).then(() => {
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
          title: '溫馨提示',
          message: '您還沒有綁定數字錢包，確定去綁定嗎？',
          className: 'app-dialog',
          confirmButtonText: '確定',
        }).then(() => {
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
  <div class="withdraw-page">
    <div class="withdraw-hero">
      <NavBar title="提取資金">
        <button type="button" class="withdraw-hero__record" @click="toPage('/my/withdrawRecord')">
          <div i-carbon:document></div>
        </button>
      </NavBar>
      <div class="withdraw-hero__copy">
        <p>Withdraw</p>
        <h2>選擇提取方式</h2>
        <span>安全出金 · 到賬後請核對收款帳戶</span>
      </div>
    </div>

    <van-tabs v-model:active="active" class="withdraw-tabs">
      <van-tab title="中國銀聯">
        <bankCard :card_id="state.wallet_id" />
      </van-tab>
      <van-tab title="數字錢包">
        <numberCard :wallet_id="state.wallet_id" />
      </van-tab>
      <van-tab title="香港帳戶">
        <hkBankCard :card_id="state.wallet_id" />
      </van-tab>
    </van-tabs>
  </div>
</template>

<style scoped lang="scss">
.withdraw-page {
  min-height: 100%;
  margin-top: -46px;
  background: #F6F4EE;
}

.withdraw-hero {
  padding: 46px 0 18px;
  background:
    radial-gradient(circle at 88% -10%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(165deg, #003087 0%, #0047AB 52%, #00256A 100%);
}

.withdraw-hero__copy {
  padding: 10px 18px 4px;
  color: #fff;

  p {
    margin: 0;
    color: #FFC20E;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
  }

  h2 {
    margin: 8px 0 0;
    font-size: 22px;
    font-weight: 700;
  }

  span {
    display: block;
    margin-top: 8px;
    color: rgba(255, 255, 255, 0.78);
    font-size: 12px;
  }
}

.withdraw-hero__record {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  cursor: pointer;

  div {
    font-size: 16px;
  }
}

:deep(.van-nav-bar) {
  background: transparent;
}

:deep(.van-hairline--bottom::after) {
  display: none;
}

:deep(.van-nav-bar .van-icon) {
  color: #fff !important;
}

:deep(.van-nav-bar__title) {
  color: #fff;
  font-weight: 600;
}

:deep(.withdraw-tabs) {
  .van-tabs__wrap {
    background: #fff;
  }

  .van-tab {
    color: #8A94A6;
    font-size: 15px;
  }

  .van-tab--active {
    color: #003087;
    font-weight: 700;
  }

  .van-tabs__line {
    width: 28px !important;
    height: 3px;
    background: #FFC20E;
    border-radius: 2px;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
