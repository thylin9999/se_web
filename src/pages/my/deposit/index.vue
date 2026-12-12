<script setup lang="ts">
import { showConfirmDialog } from 'vant'

const router = useRouter()
const common = useCommonStore()

const limitText = computed(
  () => `單筆 ${common.config.depost_min} – ${common.config.depost_max}`,
)

const cardNavList = [
  {
    cardName: '中國銀聯存入',
    hint: '銀行卡轉帳',
    path: '/my/deposit/bankCard',
    icon: 'i-carbon:finance',
    no: '01',
  },
  {
    cardName: '香港帳戶存入',
    hint: '港幣帳戶',
    path: '/my/deposit/hkBankCard',
    icon: 'i-carbon:currency',
    no: '02',
  },
  {
    cardName: '貴金屬存入',
    hint: '黃金 / 白銀',
    path: '/my/deposit/metalCard',
    icon: 'i-carbon:chart-candlestick',
    no: '03',
  },
  {
    cardName: '數字貨幣存入',
    hint: '鏈上轉帳',
    path: '/my/deposit/numberCard',
    icon: 'i-carbon:data-connected',
    no: '04',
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
  <div class="sp-deposit">
    <NavBar title="入金">
      <button type="button" class="sp-deposit__record" aria-label="入金記錄" @click="toCr">
        <span class="i-carbon:receipt"></span>
      </button>
    </NavBar>

    <section class="sp-deposit__sheet">
      <div class="sp-deposit__head">
        <p class="sp-deposit__kicker">
          資金
        </p>
        <h2 class="sp-deposit__title">
          選擇入金方式
        </h2>
        <p class="sp-deposit__limit">
          {{ limitText }}
        </p>
      </div>

      <button
        v-for="item in cardNavList"
        :key="item.path"
        type="button"
        class="sp-deposit__row"
        @click="toPage(item.path)"
      >
        <span class="sp-deposit__no">{{ item.no }}</span>
        <span class="sp-deposit__icon" :class="item.icon"></span>
        <span class="sp-deposit__main">
          <strong>{{ item.cardName }}</strong>
          <em>{{ item.hint }} · {{ limitText }}</em>
        </span>
        <i>›</i>
      </button>
    </section>
  </div>
</template>

<style scoped lang="scss">
.sp-deposit {
  width: 100%;
  max-width: 100%;
  min-height: 100%;
  overflow-x: hidden;
  background: #F3F4F6;

  &__record {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    font-size: 20px;
    color: #fff;
    background: transparent;
    border: none;
    cursor: pointer;
  }

  &__sheet {
    width: 100%;
    background: #fff;
    border-top: 1px solid #E6E8EB;
  }

  &__head {
    padding: 16px 16px 10px;
  }

  &__kicker {
    margin: 0;
    color: #8A8F98;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.4px;
  }

  &__title {
    margin: 4px 0 0;
    color: #1C1C1C;
    font-size: 17px;
    font-weight: 700;
  }

  &__limit {
    margin: 8px 0 0;
    color: #8A8F98;
    font-size: 12px;
  }

  &__row {
    display: grid;
    grid-template-columns: auto auto 1fr auto;
    gap: 10px;
    align-items: center;
    width: 100%;
    padding: 14px 16px;
    text-align: left;
    background: #fff;
    border: none;
    border-top: 1px solid #EEEFF1;
    cursor: pointer;

    &:active {
      background: #F3F4F6;
    }
  }

  &__no {
    min-width: 22px;
    color: #D0121A;
    font-size: 11px;
    font-weight: 700;
  }

  &__icon {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    font-size: 20px;
    color: #D0121A;
    background: #FCE8E9;
    border-radius: 4px;
  }

  &__main {
    min-width: 0;

    strong {
      display: block;
      color: #1C1C1C;
      font-size: 15px;
      font-weight: 700;
    }

    em {
      display: block;
      margin-top: 4px;
      color: #8A8F98;
      font-size: 12px;
      font-style: normal;
      line-height: 1.35;
    }
  }

  &__row i {
    color: #D0121A;
    font-size: 22px;
    font-style: normal;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
