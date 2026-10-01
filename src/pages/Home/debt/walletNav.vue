<script setup lang="ts">
import icon_dq from '~/assets/images/icons/icon_dq.png'
import icon_yhk from '~/assets/images/icons/icon_yhk.png'
import icon_appxz from '~/assets/images/icons/icon_appxz.png'
import icon_kf from '~/assets/images/icons/icon_kf.png'

const { t } = useI18n()
const { toNewWindow } = useNewWindow()
const common = useCommonStore()
const router = useRouter()
const navList = computed(() => [
  // {
  //   name: '银行卡',
  //   path: '/my/userCenter/payCard',
  //   icon: yhk,
  //   type: 'route',

  // },
  {
    name: t('nav.deposit'),
    path: '/deposit',
    icon: icon_dq,
    type: 'route',
  },

  {
    name: t('home.walletManage'),
    path: '/my/userCenter/payCard',
    icon: icon_yhk,
    type: 'route',
  },
  // {
  //   name: '下載',
  //   path: isIOS() ? common.config.ios_download_link : common.config.android_download_link,
  //   icon: icon_appxz,
  //   type: 'link',
  // },
  {
    name: t('home.download'),
    path: '/maintain',
    icon: icon_appxz,
    type: 'route',
  },
  {
    name: t('nav.service'),
    path: common.config.kefu_link,
    icon: icon_kf,
    type: 'link',
  },
])

function toPage(type: string, path: string) {
  if (type === 'route')
    router.push(path)
  else if (type === 'link')
    toNewWindow(path)
}
</script>

<template>
  <div class="bottom-[-80px] z-10 ml-[3%] mt-[10px] w-[94%] flex-between-center rounded-[6px] bg-[#fff] p-[20px] drop-shadow-sm">
    <div v-for="(item, index) in navList" :key="index" class="flex-col-center" @click="toPage(item.type, item.path)">
      <img :src="item.icon" alt="" class="mb-[6px] w-[38px]" />
      <span class="text-[12px] text-[#000]">{{ item.name }}</span>
    </div>
  </div>
</template>

<style scoped></style>
