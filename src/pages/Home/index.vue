<script setup lang="ts">
import dabt from './debt/index.vue'

// import notice from './notice/index.vue'
import news from './news/index.vue'
import swiper from './swiper/index.vue'
import NoticeDialog from '~/components/NoticeDialog.vue'
import lineChart from '~/pages/market/lineChart.vue'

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
  <dabt />
<!--  <swiper />-->
  <news />
  <!--  <notice /> -->

  <NoticeDialog />
  <div class="mb-[15px] bg-white pl-[10px] pr-[10px]">
    <span class="dot pl-[15px] line-height-[40px]">市場趨勢</span>
    <lineChart />
  </div>
</template>

<style scoped></style>
