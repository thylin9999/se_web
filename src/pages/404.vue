<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div>
    <van-empty image="error" :description="t('common.pageNotFound')" />
  </div>
</template>

<route lang="yaml">
meta:
  layout: 404
</route>
