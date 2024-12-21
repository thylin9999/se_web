<script setup lang="ts">
import cr from '~/assets/images/icons/icon_ljcr.png'
import sh from '~/assets/images/icons/icon_wysh.png'
import jy from '~/assets/images/icons/icon_wyjy.png'
import zb from '~/assets/images/icons/icon_wyzb.png'

const props = defineProps({
  noBg: {
    type: Boolean,
    default: false,
  },
})
const router = useRouter()
const navList = [
  {
    name: '存入',
    path: '/my/deposit',
    icon: cr,

  },
  {
    name: '贖回',
    path: '/my/withdraw',
    icon: sh,

  },

  {
    name: '交易',
    path: '/my/tradeRecord',
    icon: jy,

  },
  {
    name: '賬變',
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
    class="h-[120px] w-full flex-center p-[15px]"
  >
    <div class="h-[120px] w-full flex-between-center rounded-2 bg-white px-[20px]">
      <div v-for="(item, index) in navList" :key="index" class="flex-col-center" @click="toPage(item.path)">
        <img :src="item.icon" alt="" class="mb-[4px] w-[38px] rounded-[10px] shadow-base" />
        <span class="mt-[6px] text-base text-[#000]">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
