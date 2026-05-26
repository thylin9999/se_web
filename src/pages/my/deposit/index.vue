<script setup lang="ts">
import { showConfirmDialog } from 'vant'
import bankCard from '~/assets/images/icons/icon_bank_card.png'
import hkCard from '~/assets/images/icons/icon_hk_card.png'
import metalCard from '~/assets/images/icons/icon_metal_card.png'
import numberCard from '~/assets/images/icons/icon_number_card.png'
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
  <div class="w-full">
    <NavBar title="入金方式">
      <img class="w-[24px]" :src="iconCr" alt="" @click="toCr" />
      <!--      <span class="text-[#2563eb]" @click="toCr">入金記錄</span> -->
    </NavBar>
    <div class="w-full flex-col-center p-[20px]">
      <div
        v-for="(item, index) in cardNavList"
        :key="index"
        class="mb-[20px] h-[84px] w-full flex-between-center rounded-[8px] bg-white p-[10px] shadow-base"
        @click="toPage(item.path)"
      >
        <img :src="item.icon" alt="" class="w-[50px]" />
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
