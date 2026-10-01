<script setup lang="ts">
import dlmm from '~/assets/images/user/oftenNav/dlmm.png'
import zfmm from '~/assets/images/user/oftenNav/zfmm.png'
import qbgl from '~/assets/images/user/oftenNav/qbgl.png'
import jyjl from '~/assets/images/user/oftenNav/jyjl.png'
import crjl from '~/assets/images/user/oftenNav/crjl.png'
import zbjl from '~/assets/images/user/oftenNav/zdjl.png'
import dqjl from '~/assets/images/user/oftenNav/dqjl.png'

const { t } = useI18n()
const router = useRouter()
const navList = computed(() => [
  { name: t('my.loginPassword'), path: '/my/userCenter/loginPassword', icon: dlmm },
  { name: t('my.tradePassword'), path: '/my/userCenter/tradePassword', icon: zfmm },
  { name: t('my.wallet'), path: '/my/userCenter/payCard', icon: qbgl },
  { name: t('my.tradeDetail'), path: '/my/tradeRecord', icon: jyjl },
  { name: t('my.rechargeRecord'), path: '/my/rechargeRecord', icon: crjl },
  { name: t('my.ledgerRecord'), path: '/my/ledgerRecord', icon: zbjl },
  { name: t('my.terminalRecord'), path: '/my/terminalRecord', icon: dqjl },
])

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="often-card w-full">
    <div class="px-[16px] pb-[8px] pt-[16px]">
      <span class="text-[16px] font-700 text-[#222]">{{ t('my.oftenTitle') }}</span>
    </div>

    <div class="grid-wrap px-[8px] pb-[12px]">
      <div
        v-for="(item, index) in navList"
        :key="index"
        class="grid-item"
        @click="toPage(item.path)"
      >
        <div class="icon-box">
          <img :src="item.icon" alt="" class="icon-img" />
        </div>
        <span class="mt-[10px] text-center text-[13px] text-[#333]">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.often-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(255, 102, 0, 0.06);
}

.grid-wrap {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px 0;
}

.grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 12px 4px;
  cursor: pointer;
}

.icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  background: #FFF3E8;
  border-radius: 14px;
}

.icon-img {
  width: 32px;
  height: 32px;
  object-fit: contain;
  filter: brightness(0) saturate(100%) invert(48%) sepia(93%) saturate(1800%) hue-rotate(1deg) brightness(102%) contrast(104%);
}
</style>
