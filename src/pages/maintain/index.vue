<script setup lang="ts">
import appMaintain from '~/assets/images/app/app_maintain.png'

const { t } = useI18n()
</script>

<template>
  <div class="relative w-full">
    <img :src="appMaintain" class="w-full" alt="" />
    <div class="absolute bottom-[200px] left-[40%] text-[26px] font-bold tracking-[6px] italic text-[#eee]">
      {{ t('other.maintain') }}
    </div>
  </div>
</template>
