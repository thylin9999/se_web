<script setup lang="ts">
// import cr from '~/assets/images/icons/icon_ljcr.png'
// import sh from '~/assets/images/icons/icon_wysh.png'
// import jy from '~/assets/images/icons/icon_wyjy.png'
// import zb from '~/assets/images/icons/icon_wyzb.png'
// 这次更换了图案
import cr from '~/assets/images/tradeNav/ljcr.png'
import sh from '~/assets/images/tradeNav/wysh.png'
import jy from '~/assets/images/tradeNav/wyjy.png'
import zb from '~/assets/images/tradeNav/wdzh.png'

const props = defineProps({
  noBg: {
    type: Boolean,
    default: false,
  },
})
const router = useRouter()
const navList = [
  {
    name: '入金',
    path: '/my/deposit',
    icon: cr,

  },
  {
    name: '出金',
    path: '/my/withdraw',
    icon: sh,

  },

  {
    name: '交易',
    path: '/my/tradeRecord',
    icon: jy,

  },
  {
    name: '帳單',
    path: '/my/ledgerRecord',
    icon: zb,

  },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div
    class="com-shadow w-full flex-center"
  >
    <div class="h-[80px] w-full flex justify-between">
      <div v-for="(item, index) in navList" :key="index" class="flex-col-center" @click="toPage(item.path)">
        <img :src="item.icon" alt="" class="mb-[4px] w-[40px] rounded-[10px]" />
        <span class="mt-[6px] text-base text-[#222]">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
