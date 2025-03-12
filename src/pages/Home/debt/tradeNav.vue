<script setup lang="ts">
import ljcr from '~/assets/images/icons/icon_ljcr.png'
import wysh from '~/assets/images/icons/icon_wysh.png'
import logo from '~/assets/images/icons/logo-center.png'
import wyjy from '~/assets/images/icons/icon_wyjy.png'
import wyzb from '~/assets/images/icons/icon_wyzb.png'

const router = useRouter()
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
    name: '星展理財',
    path: '',
    icon: logo,
  },
  {
    name: '交易記錄',
    path: '/my/tradeRecord',
    // path: '/trade',
    icon: wyjy,
  },
  {
    name: '我的賬變',
    path: '/my/ledgerRecord',
    icon: wyzb,

  },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="m-auto flex-center">
    <div v-for="(item, index) in navList" :key="index" class="mx-[4px] w-[80px] flex-col-center py-[8px]" @click="toPage(item.path)">
      <img v-if="item.path !== ''" :src="item.icon" alt="" class="mb-[6px] w-[36px]" />
      <img v-else :src="item.icon" alt="" class="mb-[6px] w-[46px]" />
      <span class="text-base text-[#fff]">{{ item.name }}</span>
    </div>
  </div>
</template>

<style scoped>
</style>
