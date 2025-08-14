<script setup lang="ts">
import dlmm from '~/assets/images/icons/icon_user_dlmm.png'
import zfmm from '~/assets/images/icons/icon_user_zfmm.png'
import kpgl from '~/assets/images/icons/icon_user_kpgl.png'
import jyjl from '~/assets/images/icons/icon_user_jyjl.png'
import crjl from '~/assets/images/icons/icon_user_crjl.png'
import zbjl from '~/assets/images/icons/icon_user_zbjl.png'
import dqjl from '~/assets/images/icons/icon_user_dqjl.png'

const router = useRouter()
const navList = [
  {
    name: '登錄密碼',
    path: '/my/userCenter/loginPassword',
    icon: dlmm,

  },
  {
    name: '支付密碼',
    path: '/my/userCenter/tradePassword',
    icon: zfmm,

  },

  {
    name: '錢包管理',
    path: '/my/userCenter/payCard',
    icon: kpgl,

  },
  {
    name: '交易記錄',
    path: '/my/tradeRecord',
    icon: jyjl,

  },
  {
    name: '存入記錄',
    path: '/my/rechargeRecord',
    icon: crjl,

  },

  {
    name: '賬變記錄',
    path: '/my/ledgerRecord',
    icon: zbjl,

  },
  {
    name: '定期記錄',
    path: '/my/terminalRecord',
    icon: dqjl,

  },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="w-full border border-[#FBF1EA] rounded-2 border-solid bg-[#fff]">
    <div class="w-full flex-start-center p-[20px]">
      <span class="txt-title text-lg font-500 text-assist6">更多功能</span>
    </div>
    <div class="mt-[8px] w-full flex flex-wrap">
      <div v-for="(item, index) in navList" :key="index" class="mb-[28px] w-[25%] flex items-center" @click="toPage(item.path)">
        <div class="mb-[8px] w-[100%] flex flex-col items-center">
          <img :src="item.icon" alt="" class="mx-[10px] mb-[5px] w-[32px]" />
          <div class="flex-between-center flex-1 text-[12px] font-400 text-[#333]">
            <span>{{ item.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.txt-title{
  display: block;
  position: relative;
}
</style>
