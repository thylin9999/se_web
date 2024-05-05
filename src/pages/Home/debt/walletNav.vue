<script setup lang="ts">
// import yhk from '~/assets/images/icons/icon_yhk.png'
import icon_dq from '~/assets/images/icons/icon_dq.png'
import icon_yhk from '~/assets/images/icons/icon_yhk.png'
import icon_appxz from '~/assets/images/icons/icon_appxz.png'
import icon_kf from '~/assets/images/icons/icon_kf.png'

const { toNewWindow } = useNewWindow()
const common = useCommonStore()
const router = useRouter()
const navList = [
  // {
  //   name: '银行卡',
  //   path: '/my/userCenter/payCard',
  //   icon: yhk,
  //   type: 'route',

  // },
  {
    name: '定期',
    path: '/deposit',
    icon: icon_dq,
    type: 'route',
  },

  {
    name: '錢包管理',
    path: '/my/userCenter/payCard',
    icon: icon_yhk,
    type: 'route',
  },
  // {
  //   name: 'APP下載',
  //   path: isIOS() ? common.config.ios_download_link : common.config.android_download_link,
  //   icon: icon_appxz,
  //   type: 'link',
  // },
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
]

function toPage(type: string, path: string) {
  if (type === 'route')
    router.push(path)
  else if (type === 'link')
    toNewWindow(path)
}
</script>

<template>
  <div class=" wallet-nav flex  bg-[#fff] mx-[10px] py-[10px]">
    <div v-for="(item, index) in navList" :key="index" class="flex-col-center" @click="toPage(item.type, item.path)">
      <img :src="item.icon" alt="" class="mb-[5px] w-[40px]" />
      <span class="text-base font-400 text-[#331313]">{{ item.name }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.wallet-nav {
  background-image: linear-gradient(180deg, rgba(255,255,255,0.51) 0%, #FFFFFF 100%);
  box-shadow: 0 2px 8px 0 rgba(0,0,0,0.10);
  border-radius: 10px;
  justify-content: space-evenly;
}
</style>
