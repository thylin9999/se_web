<script setup lang="ts">
import { onMounted, ref } from 'vue'

const common = useCommonStore()
const url = ref(common.config.zixun_link) // iframe加载的地址

const showLoading = ref(true)

onMounted(() => {
  setTimeout(() => {
    showLoading.value = false // 8秒后隐藏loading层
  }, 8000)
})
</script>

<template>
  <div class="relative h-screen w-screen overflow-hidden bg-white">
    <!-- IFRAME 页面 -->
    <iframe
      class="iframe-box h-full w-full"
      :src="url"
      frameborder="0"
    ></iframe>

    <!-- Loading 遮罩层 -->
    <div
      v-if="showLoading"
      class="absolute left-0 top-0 z-10 h-full w-full flex flex-col items-center justify-center bg-white"
    >
      <van-loading type="spinner" color="#0099E6" size="40px" />
      <div class="mt-4 text-base text-[#666]">
        {{ t('common.loading') }}
      </div>
    </div>
  </div>
</template>

<style scoped>
iframe {
  border: none;
  height: calc(100vh - 60px);
}
</style>
