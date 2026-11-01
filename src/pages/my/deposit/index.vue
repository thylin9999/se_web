<script setup lang="ts">
import { showConfirmDialog } from 'vant'
import bankCard from '~/assets/images/icons/deposit/unionpay.png'
import hkCard from '~/assets/images/icons/deposit/hk.png'
import metalCard from '~/assets/images/icons/deposit/metal.png'
import numberCard from '~/assets/images/icons/deposit/crypto.png'

const router = useRouter()
const common = useCommonStore()
const cardNavList = [
  {
    icon: bankCard,
    cardName: '中國銀聯存入',
    hint: '境內轉賬',
    des: `單筆 ¥${common.config.depost_min} - ¥${common.config.depost_max}`,
    path: '/my/deposit/bankCard',
  },
  {
    icon: hkCard,
    cardName: '香港帳戶存入',
    hint: '港幣入金',
    des: `單筆 ¥${common.config.depost_min} - ¥${common.config.depost_max}`,
    path: '/my/deposit/hkBankCard',
  },
  {
    icon: metalCard,
    cardName: '貴金屬存入',
    hint: '實物克數',
    des: `單筆 ¥${common.config.depost_min} - ¥${common.config.depost_max}`,
    path: '/my/deposit/metalCard',
  },
  {
    icon: numberCard,
    cardName: '數字貨幣存入',
    hint: 'USDT / 美元',
    des: `單筆 ¥${common.config.depost_min} - ¥${common.config.depost_max}`,
    path: '/my/deposit/numberCard',
  },
]

const user = useUserStore()
function toPage(path: string) {
  if (!user.userInfo.real_name) {
    showConfirmDialog({
      title: '溫馨提示',
      message: '您還未完善個人資料',
      className: 'app-dialog',
      confirmButtonText: '確定',
    }).then(() => {
      router.push('/my/userCenter/baseInfo')
    })
  }
  else {
    router.push(path)
  }
}
function toCr() {
  router.push('/my/rechargeRecord')
}
</script>

<template>
  <div class="deposit-page">
    <div class="deposit-hero">
      <NavBar title="存入資金">
        <button type="button" class="deposit-hero__record" @click="toCr">
          <div i-carbon:document></div>
        </button>
      </NavBar>
      <div class="deposit-hero__copy">
        <p>Deposit</p>
        <h2>選擇存入方式</h2>
        <span>資金安全托管 · 到賬後即可交易</span>
      </div>
    </div>

    <div class="deposit-sheet">
      <button
        v-for="item in cardNavList"
        :key="item.path"
        type="button"
        class="deposit-card"
        @click="toPage(item.path)"
      >
        <div class="deposit-card__thumb">
          <img :src="item.icon" alt="" />
        </div>
        <div class="deposit-card__body">
          <div class="deposit-card__name">
            <strong>{{ item.cardName }}</strong>
            <em>{{ item.hint }}</em>
          </div>
          <p>{{ item.des }}</p>
        </div>
        <span class="deposit-card__cta">選擇</span>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.deposit-page {
  min-height: 100%;
  margin-top: -46px;
  padding-bottom: 20px;
  background: #F6F4EE;
}

.deposit-hero {
  padding: 46px 0 22px;
  background:
    radial-gradient(circle at 88% -10%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(165deg, #003087 0%, #0047AB 52%, #00256A 100%);
}

.deposit-hero__copy {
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
    line-height: 1.35;
  }

  span {
    display: block;
    margin-top: 8px;
    color: rgba(255, 255, 255, 0.78);
    font-size: 12px;
  }
}

.deposit-hero__record {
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

.deposit-sheet {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: -6px;
  padding: 16px 16px 0;
}

.deposit-card {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px;
  text-align: left;
  background: #fff;
  border: none;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0, 48, 135, 0.05);
  cursor: pointer;

  &:active {
    opacity: 0.9;
  }

  &__thumb {
    flex-shrink: 0;
    width: 52px;
    height: 52px;
    overflow: hidden;
    background: #F6F4EE;
    border-radius: 14px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__body {
    flex: 1;
    min-width: 0;

    p {
      margin: 6px 0 0;
      color: #8A94A6;
      font-size: 12px;
    }
  }

  &__name {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;

    strong {
      color: #1A1A1A;
      font-size: 15px;
      font-weight: 700;
    }

    em {
      padding: 2px 6px;
      color: #003087;
      font-size: 10px;
      font-style: normal;
      background: #EEF3FB;
      border-radius: 999px;
    }
  }

  &__cta {
    flex-shrink: 0;
    padding: 7px 12px;
    color: #003087;
    font-size: 12px;
    font-weight: 700;
    background: #FFC20E;
    border-radius: 999px;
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
</style>

<route lang="yaml">
meta:
  layout: user
</route>
