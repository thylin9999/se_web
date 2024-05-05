<script setup lang="ts">
import dabt from './debt/index.vue'
import notice from './notice/index.vue'
import swiper from './swiper/index.vue'
import news from './news/index.vue'
import walletNav from './debt/walletNav.vue'
import NoticeDialog from '~/components/NoticeDialog.vue'
</script>

<template>
  <dabt />
  <swiper />
  <walletNav />
  <notice />
  <news />
  <NoticeDialog />
</template>

<style scoped></style>
