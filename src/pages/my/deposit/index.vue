<script setup lang="ts">
import { showConfirmDialog } from 'vant'
import bankCard from '~/assets/images/icons/deposit/unionpay.png'
import hkCard from '~/assets/images/icons/deposit/hk.png'
import metalCard from '~/assets/images/icons/deposit/metal.png'
import numberCard from '~/assets/images/icons/deposit/crypto.png'
import iconCr from '~/assets/images/icons/icon_Cr.png'

const router = useRouter()
const common = useCommonStore()
const cardNavList = [
  {
    icon: bankCard,
    cardName: '中國銀聯存入',
    des: `單筆 ${common.config.depost_min}  -  ${common.config.depost_max}`,
    path: '/my/deposit/bankCard',
  },
  {
    icon: hkCard,
    cardName: '香港帳戶存入',
    des: `單筆 ${common.config.depost_min}  -  ${common.config.depost_max}`,
    path: '/my/deposit/hkBankCard',
  },
  {
    icon: metalCard,
    cardName: '貴金屬存入',
    des: `單筆 ${common.config.depost_min}  -  ${common.config.depost_max}`,
    path: '/my/deposit/metalCard',
  },
  {
    icon: numberCard,
    cardName: '數字貨幣存入',
    des: `單筆 ${common.config.depost_min}  -  ${common.config.depost_max}`,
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
    }).then((result) => {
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
  <div class="deposit-page w-full">
    <NavBar title="入金方式">
      <img class="w-[24px]" :src="iconCr" alt="" @click="toCr" />
    </NavBar>
    <div class="deposit-list w-full flex-col-center p-[20px]">
      <div
        v-for="(item, index) in cardNavList"
        :key="index"
        class="deposit-card mb-[16px] h-[84px] w-full flex-between-center rounded-[12px] bg-white p-[12px]"
        @click="toPage(item.path)"
      >
        <div class="icon-wrap">
          <img :src="item.icon" alt="" class="icon-img" />
        </div>
        <div class="mx-[12px] h-full flex-col-center-start flex-1">
          <span class="mb-[8px] text-[15px] font-600 text-[#222]">{{ item.cardName }}</span>
          <span class="text-[13px] text-[#999]">{{ item.des }}</span>
        </div>
        <div i-carbon:chevron-right class="text-[18px] text-[#FF6600]"></div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.deposit-page {
  min-height: 100%;
  background: #FFF7F0;
}

.deposit-list {
  padding-top: 16px;
}

.deposit-card {
  box-shadow: 0 4px 14px rgba(255, 102, 0, 0.08);
  border: 1px solid rgba(255, 102, 0, 0.08);
  transition: transform 0.15s ease;

  &:active {
    transform: scale(0.99);
    background: #FFF9F4;
  }
}

.icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  overflow: hidden;
  border-radius: 12px;
  flex-shrink: 0;
}

.icon-img {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 12px;
}

:deep(.van-nav-bar) {
  background: #fff;
}

:deep(.van-nav-bar .van-icon) {
  color: #FF6600 !important;
}

:deep(.van-nav-bar__title) {
  color: #222;
  font-weight: 600;
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
