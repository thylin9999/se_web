<script setup lang="ts">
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
    正在跳轉客服...
  </div>
</template>

<style lang="scss" scoped>
.page {
  height: calc(100vh - 60px);
  color: #fff;
  background:
    radial-gradient(circle at 88% -10%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(165deg, #003087 0%, #0047AB 52%, #00256A 100%);
}

.relative {
  height: 100%;
  // background: radial-gradient(rgba(0, 255, 0, 0), rgba(41, 197, 151, .2), rgba(0, 255, 0, 0));
}
</style>
