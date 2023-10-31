<script setup lang="ts">
import ljcr from '~/assets/images/icons/icon_ljcr.png'
import wysh from '~/assets/images/icons/icon_wysh.png'
import wyjy from '~/assets/images/icons/icon_wyjy.png'
import wyzb from '~/assets/images/icons/icon_wyzb.png'

const {isDemoAccount} = useGlobalData()
const router = useRouter()
const navList = [
  {
    name: '入金する',
    path: '/my/deposit',
    icon: ljcr,
    validateDemo: true,
  },
  {
    name: '償還する',
    path: '/my/withdraw',
    icon: wysh,
    validateDemo: true,
  },

  {
    name: '取引する',
    path: '/trade',
    icon: wyjy,

  },
  {
    name: 'アカウント変動',
    path: '/my/ledgerRecord',
    icon: wyzb,

  },
]

function toPage(path: string, item?: any) {
  if (item && item.validateDemo) {
    if (isDemoAccount())
      return
  }

  router.push(path)
}
</script>

<template>
  <div class="mt-[30px] flex-between-center px-[20px]">
    <div v-for="(item, index) in navList" :key="index" class="flex-col-center" @click="toPage(item.path, item)">
      <img :src="item.icon" alt="" class="mb-[16px] w-[36px]"/>
      <span class="text-base font-600 text-white">{{ item.name }}</span>
    </div>
  </div>
</template>

<style scoped></style>
