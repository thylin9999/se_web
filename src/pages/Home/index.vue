<script setup lang="ts">
import dabt from './debt/index.vue'

// import notice from './notice/index.vue'
import news from './news/index.vue'
import NoticeDialog from '~/components/NoticeDialog.vue'
import lineChart from '~/pages/market/lineChart.vue'

const router = useRouter()

function goMore() {
  router.push({ path: '/market' })
}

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
  <!--  <swiper /> -->
  <news />
  <!--  <notice /> -->

  <NoticeDialog />
  <div class="mb-[15px] justify-center bg-white pl-[10px] pr-[10px]">
    <p class="dot flex items-center justify-between pl-[15px] line-height-[40px]">
      <span>市場趨勢</span>
      <span @click="goMore">查看更多</span>
    </p>
    <lineChart />
  </div>
</template>

<style scoped></style>
