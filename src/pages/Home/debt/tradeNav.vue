<script setup lang="ts">
// import ljcr from '~/assets/images/icons/icon_ljcr.png'
import wysh from '~/assets/images/icons/icon_wysh.png'
import wyjy from '~/assets/images/icons/icon_wyjy.png'
import wyzb from '~/assets/images/icons/icon_wyzb.png'
import icon_appxz from '~/assets/images/icons/icon_appxz.png'
import icon_kf from '~/assets/images/icons/icon_kf.png'

const router = useRouter()
const common = useCommonStore()
const navList = [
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
    icon: wyzb,
  },
  {
    name: 'APP下載',
    path: '/maintain',
    icon: icon_appxz,
    type: 'route',
  },
  {
    name: '客服',
    path: common.config.kefu_link,
    icon: icon_kf,
    type: 'link',
  },
  {
    name: '客服',
    path: common.config.kefu_link,
    icon: icon_kf,
    type: 'link',
  },
  {
    name: '客服',
    path: common.config.kefu_link,
    icon: icon_kf,
    type: 'link',
  },
  {
    name: '客服',
    path: common.config.kefu_link,
    icon: icon_kf,
    type: 'link',
  },
  {
    name: '客服',
    path: common.config.kefu_link,
    icon: icon_kf,
    type: 'link',
  },
  // {
  //   name: '立即存入',
  //   path: '/my/deposit',
  //   icon: ljcr,
  // },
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
    <div v-for="(item, index) in navList" :key="index" class="w-[20%] flex-col-center" @click="toPage(item.path)">
      <img :src="item.icon" alt="" class="mb-[8px] mt-[10px] w-[44px]" />
      <span class="text-[12px] text-[#000]">{{ item.name }}</span>
    </div>
  </div>
</template>

<style scoped>
</style>
