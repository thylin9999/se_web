<script setup lang="ts">
import cr from '~/assets/images/icons/icon_user_cr.png'
import sh from '~/assets/images/icons/icon_user_sh.png'
import jy from '~/assets/images/icons/icon_user_jy.png'
import zb from '~/assets/images/icons/icon_user_zb.png'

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
    class="h-[120px] w-full flex-center p-[20px]"
  >
    <div class="h-[120px] w-full flex-between-center px-[10px]">
      <div v-for="(item, index) in navList" :key="index" class="flex-col-center" @click="toPage(item.path)">
        <img :src="item.icon" alt="" class="mb-[4px] w-[48px] rounded-[10px] shadow-base" />
        <span class="mt-[6px] text-base text-assist3">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
