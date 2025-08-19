<script setup lang="ts">
import ljcr from '~/assets/images/tradeNav/ljcr.png'
import wysh from '~/assets/images/tradeNav/wysh.png'
import wyjy from '~/assets/images/tradeNav/wyjy.png'
import wdzb from '~/assets/images/tradeNav/wdzh.png'
import dq from '~/assets/images/tradeNav/dq.png'
import sshq from '~/assets/images/tradeNav/sshq.png'
import qbgl from '~/assets/images/tradeNav/qbgl.png'
import kf from '~/assets/images/tradeNav/kf.png'

const router = useRouter()
const common = useCommonStore()
const navList = [
  {
    name: '立即存入',
    path: '/my/deposit',
    icon: ljcr,
  },
  {
    name: '我要贖回',
    path: '/my/withdraw',
    icon: wysh,
  },
  {
    name: '我要交易',
    path: '/trade',
    icon: wyjy,
  },
  {
    name: '我的賬變',
    path: '/my/ledgerRecord',
    icon: wdzb,
  },
  {
    name: '定期',
    path: '/deposit',
    icon: dq,
    type: 'route',
  },
  {
    name: '行情',
    path: '/market',
    icon: sshq,
    type: 'route',
  },
  {
    name: '钱包',
    path: '/my/userCenter/payCard',
    icon: qbgl,
    type: 'route',
  },
  {
    name: '客服',
    path: common.config.kefu_link,
    icon: kf,
    type: 'link',
  },
]

function toPage(path: string) {
  console.log(path)
  if (path.includes('http'))
    window.open(path)

  else
    router.push(path)
}
</script>

<template>
  <!--  <div class="px-[20px] pt-[20px] text-[16px] font-bold text-[#002131]"> -->
  <!--    快捷入口 -->
  <!--  </div> -->
  <div class="z-10 m-auto w-[90%] flex-between-center flex-wrap rounded-2 bg-[#fff] px-[20px] pb-[20px] pt-[10px]" style="box-shadow: 0 0 5px rgba(0, 0, 0, 0.2);">
    <div v-for="(item, index) in navList" :key="index" class="w-[21%] flex-col-center" @click="toPage(item.path)">
      <img :src="item.icon" alt="" class="mb-[8px] mt-[14px] w-[44px]" />
      <span class="text-[14px] text-[#000]">{{ item.name }}</span>
    </div>
  </div>
</template>

<style scoped>
</style>
