<script setup lang="ts">
import dabt from './debt/index.vue'

// import notice from './notice/index.vue'
// import news from './news/index.vue'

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
  <div class="mb-[50px] max-w-full overflow-x-hidden">
    <dabt />

    <!--    <news /> -->
    <!--  <notice /> -->

    <NoticeDialog />
  </div>
</template>

<style scoped></style>
