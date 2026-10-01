<script setup lang="ts">
const { t } = useI18n()
const common = useCommonStore()
const { fetchGlobalConfigs } = useGlobalData()

onMounted(async () => {
  if (!common.config.kefu_link)
    await fetchGlobalConfigs()
  if (common.config.kefu_link)
    window.location.href = common.config.kefu_link
})
</script>

<template>
  <div class="page h-full w-full flex-center text-assist4">
    {{ t('other.jumpingKefu') }}
  </div>
</template>

<style lang="scss" scoped>
.page {
  background-image: url('../../assets/images/app/init_page_bg.jpg');
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  height: calc(100vh - 60px);
}

.relative {
  height: 100%;
  // background: radial-gradient(rgba(0, 255, 0, 0), rgba(41, 197, 151, .2), rgba(0, 255, 0, 0));
}
</style>
