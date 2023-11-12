<script setup lang="ts">
import { showConfirmDialog } from 'vant'
import bankCard from '~/assets/images/icons/icon_bank_card.png'
import numberCard from '~/assets/images/icons/icon_number_card.png'
import icon_jilu_cr from '~/assets/images/icons/icon_jilu_cr.png'

const router = useRouter()
const common = useCommonStore()
const cardNavList = [
  {
    icon: bankCard,
    cardName: '銀行カードで入金',
    des: `一回 ${formatMoney1(common.config.depost_min)}  -  ${formatMoney1(common.config.depost_max)}`,
    path: '/my/deposit/bankCard',
  },
  {
    icon: numberCard,
    cardName: 'デジタル通貨で入金',
    // des: `一回 ${formatMoney1(common.config.depost_min)}  -  ${formatMoney1(common.config.depost_max)}`,
    des: `一回 ${formatMoney1('50')}  -  ${formatMoney1(common.config.depost_max)}`,
    path: '/my/deposit/numberCard',
  },
]

const user = useUserStore()
function toPage(path: string) {
  if (!user.userInfo.real_name) {
    showConfirmDialog({
      title: 'ご注意',
      message: '個人情報が未完了です',
      className: 'app-dialog',
      confirmButtonText: '確認',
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
  <div class="w-full" style="padding-top: 50px">
    <NavBar title="入金方法" :right-icon="icon_jilu_cr" @click-right="clickRight" />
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
