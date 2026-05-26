<script setup lang="ts">
import dlmm from '~/assets/images/user/oftenNav/dlmm.png'
import zfmm from '~/assets/images/user/oftenNav/zfmm.png'
import qbgl from '~/assets/images/user/oftenNav/qbgl.png'
import jyjl from '~/assets/images/user/oftenNav/jyjl.png'
import crjl from '~/assets/images/user/oftenNav/crjl.png'
import zbjl from '~/assets/images/user/oftenNav/zdjl.png'
import dqjl from '~/assets/images/user/oftenNav/dqjl.png'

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
    name: '錢包',
    path: '/my/userCenter/payCard',
    icon: qbgl,
  },
  {
    name: '交易詳情',
    path: '/my/tradeRecord',
    icon: jyjl,
  },
  {
    name: '入金記錄',
    path: '/my/rechargeRecord',
    icon: crjl,
  },
  {
    name: '帳單記錄',
    path: '/my/ledgerRecord',
    icon: zbjl,
  },
  {
    name: '定期詳情',
    path: '/my/terminalRecord',
    icon: dqjl,
  },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="com-shadow w-full border border-[#FBF1EA] rounded-2 border-solid bg-[#fff]">
    <div class="w-full flex-start-center p-[20px]">
      <span class="txt-title text-lg font-bold text-[#333]">常用功能</span>
    </div>

    <div class="w-full flex flex-col px-[20px]">
      <div
        v-for="(item, index) in navList"
        :key="index"
        class="w-full flex items-center justify-between py-[16px] cursor-pointer"
        :class="index !== navList.length - 1 ? 'border-b border-[#F5F5F5]' : ''"
        @click="toPage(item.path)"
      >
        <div class="flex items-center">
          <img :src="item.icon" alt="" class="w-[20px] h-[20px] object-contain mr-[15px]" />
          <span class="text-[15px] font-400 text-[#333]">{{ item.name }}</span>
        </div>

        <div class="text-[#ccc]">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
            <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 18l6-6l-6-6"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.txt-title {
  display: block;
  position: relative;
}
</style>
