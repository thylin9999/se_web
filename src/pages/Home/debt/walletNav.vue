<script setup lang="ts">
import yhk from '~/assets/images/icons/icon_yhk.png'
import icon_dq from '~/assets/images/icons/icon_dq.png'
import icon_appxz from '~/assets/images/icons/icon_appxz.png'
import icon_kf from '~/assets/images/icons/icon_kf.png'
import icon_msg from '~/assets/images/icons/icon_message_home.png'

const {isDemoAccount} = useGlobalData()
const {toNewWindow} = useNewWindow()
const common = useCommonStore()
const router = useRouter()
const navList = [
  {
    name: '銀行カード',
    path: '/my/userCenter/payCard',
    icon: yhk,
    type: 'route',
    validateDemo: true,
  },
  {
    name: '定期',
    path: '/deposit',
    icon: icon_dq,
    type: 'route',
    validateDemo: true,
  },

  {
    name: 'メッセージ管理',
    path: '/my/msgManage',
    icon: icon_msg,
    type: 'route',
  },
  {
    name: 'アプリのダウンロード',
    path: isIOS()
      ? common.config.ios_download_link
      : common.config.android_download_link,
    icon: icon_appxz,
    type: 'link',
  },
  {
    name: 'カスタマーサポート',
    path: common.config.kefu_link,
    icon: icon_kf,
    type: 'link',
  },
]

function toPage(type: string, path: string, item?: any) {
  if (item && item.validateDemo) {
    if (isDemoAccount())
      return
  }

  if (type === 'route')
    router.push(path)
  else if (type === 'link')
    toNewWindow(path)
}
</script>

<template>
  <div class="flex-between-center bg-white p-[20px]">
    <div
      v-for="(item, index) in navList"
      :key="index"
      class="flex-col-center"
      @click="toPage(item.type, item.path, item)"
    >
      <img :src="item.icon" alt="" class="mb-[8px] w-[42px]"/>
      <span class="text-base font-600 text-assist3">{{ item.name }}</span>
    </div>
  </div>
</template>

<style scoped></style>
