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
  <div class="m-auto w-[90%] border border-[#FBF1EA] rounded-2 border-solid bg-[#fff] pb-[140px]">
    <div class="w-full flex-start-center p-[20px]">
      <span class="txt-title text-lg font-500 text-assist6">更多功能</span>
    </div>
    <div class="mt-[8px] w-full flex flex-col">
      <div v-for="(item, index) in navList" :key="index" class="mb-[8px] flex items-center justify-between" @click="toPage(item.path)">
        <div class="flex items-center p-[10px]">
          <img :src="item.icon" alt="" class="mx-[10px] w-[30px]" />
          <div class="flex-between-center flex-1 text-[14px] font-400 text-[#333]">
            <span>{{ item.name }}</span>
          </div>
        </div>
        <div>
          <van-icon class="mr-[20px] text-[#9096A1]" name="arrow" />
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
