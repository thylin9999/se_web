<script setup lang="ts">
import noData from '~/assets/images/trade/no_data.png'

const { t } = useI18n()
</script>

<template>
  <div class="mt-[20px] w-full">
    <van-empty :image="noData" :description="t('common.noContent')" />
  </div>
</template>

<style scoped>

</style>
