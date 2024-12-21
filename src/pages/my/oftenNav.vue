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
  <div class="box mt-[20px] w-full rounded-2 bg-white">
    <div class="w-full flex-start-center p-[20px]">
      <!-- <div class="mr-[4px] h-[16px] w-[5px] rounded-[5px] bg-primary"></div> -->
      <span class="txt-title text-lg font-500 text-assist6">常用功能</span>
    </div>
    <div class="mt-[8px] w-full flex-start-center-warp">
      <div v-for="(item, index) in navList" :key="index" class="mb-[28px] w-[25%] flex-col-center" @click="toPage(item.path)">
        <img :src="item.icon" alt="" class="mb-[5px] w-[28px]" />
        <span class="text-sm font-400 text-[#333]">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.txt-title{
  display: block;
  position: relative;
}
.box{
    //border-radius: 8px;
    //background-image: linear-gradient(180deg, #D6E4F9 0%, #FCFEFF 100%);
    //background-image: url("../../assets/images/user/bg-t.png");
    //background-repeat: no-repeat;
    //background-size: 100% 100%;
}
//.txt-title::after{
//  content:'';
//  left: -10px;
//  width: 5px;
//  height: 100%;
//  position: absolute;
//  background: #996600;
//  border-radius: 5px;
//}
</style>
