<script setup lang="ts">
import { showConfirmDialog } from 'vant'
import bankCard from '~/assets/images/icons/icon_bank_card.png'
import numberCard from '~/assets/images/icons/icon_number_card.png'
import hkCard from '~/assets/images/icons/icon_hk_card.png'
const router = useRouter()
const common = useCommonStore()
const cardNavList = [
  {
    icon: bankCard,
    cardName: '银联存入',
    des: `单笔 ${formatMoney1(common.config.depost_min)}  -  ${formatMoney1(common.config.depost_max)}`,
    path: '/my/deposit/bankCard',
  },
  {
    icon: hkCard,
    cardName: '香港卡存入',
    des: `单笔 ${formatMoney1(common.config.depost_min)}  -  ${formatMoney1(common.config.depost_max)}`,
    path: '/my/deposit/hkBankCard',
  },
  {
    icon: numberCard,
    cardName: '数字货币存入',
    des: `单笔 ${formatMoney1(common.config.depost_min)}  -  ${formatMoney1(common.config.depost_max)}`,
    path: '/my/deposit/numberCard',
  },
]

const user = useUserStore()
function toPage(path: string) {
  if (!user.userInfo.real_name) {
    showConfirmDialog({
      title: '温馨提示',
      message: '您还未完善个人资料',
      className: 'app-dialog',
      confirmButtonText: '确定',
    }).then((result) => {
      router.push('/my/userCenter/baseInfo')
    })
  }
  else {
    router.push(path)
  }
}

function clickRight() {
  router.push('/my/rechargeRecord')
}
</script>

<template>
  <div class="w-full">
    <NavBar title="存入方式" right-icon="icons/icon_jilu_cr" @click-right="clickRight" />
    <div class="w-full flex-col-center p-[20px]">
      <div
        v-for="(item, index) in cardNavList" :key="index"
        class="mb-[20px] h-[84px] w-full flex-between-center rounded-[8px] bg-white p-[10px] shadow-base"
        @click="toPage(item.path)"
      >
        <img :src="item.icon" alt="" class="w-[60px]" />
        <div class="mx-[6px] h-full flex-col-center-start flex-1">
          <span class="mb-[8px] text-md">{{ item.cardName }}</span>
          <span class="text-md text-assist8">{{ item.des }}</span>
        </div>
        <div i-carbon:chevron-right class="text-lg text-assist8"></div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

<route lang="yaml">
meta:
  layout: user
</route>
