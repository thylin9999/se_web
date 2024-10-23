<script setup lang="ts">
import dabt from './debt/index.vue'
import notice from './notice/index.vue'
import swiper from './swiper/index.vue'
import news from './news/index.vue'
import walletNav from './debt/walletNav.vue'
import NoticeDialog from '~/components/NoticeDialog.vue'

const router = useRouter()
function goVerify() {
  const hNow = new Date().getHours() // 当前小时
  const hLoc = localStorage.getItem('verifyTime') || -1 // 存入小时
  if (Number(hNow) !== Number(hLoc)) { // 相同小时
    router.push({ path: '/verify' })
  }
}

onMounted(() => {
  goVerify()
})
</script>

<template>
  <!--上方整体板块  -->
  <dabt />
  <!--最新行情-->
  <notice />
  <!--钱包管理-->
  <walletNav />
  <swiper />
  <!--最新咨询-->
  <news />
  <NoticeDialog />
</template>

<style scoped></style>
