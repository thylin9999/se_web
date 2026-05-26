<script setup lang="ts">
import banner1 from '~/assets/images/banner/banner1.png'
import banner2 from '~/assets/images/banner/banner2.png'
import banner3 from '~/assets/images/banner/banner3.png'
import banner4 from '~/assets/images/banner/banner4.png'

const router = useRouter()

function toPage(path: string) {
  router.push(path)
}

const carouselList = ref([
  { image: banner1 },
  { image: banner2 },
  { image: banner3 },
  { image: banner4 },
])
</script>

<template>
  <div class="relative mt-[10px] w-full flex-col px-[15px]">
    <div class="w-full overflow-hidden rounded-[12px]">
      <van-swipe class="m-auto w-full h-[160px]" :autoplay="3000" indicator-color="#2563eb">
        <van-swipe-item v-for="(item, index) in carouselList" :key="index">
          <van-image
            block
            width="100%"
            height="100%"
            fit="cover"
            :src="item.image"
          />
        </van-swipe-item>
      </van-swipe>
    </div>

    <div
      class="mt-[12px] flex items-center justify-between rounded-[8px] bg-white p-[12px] shadow-sm active:opacity-80"
      @click="toPage('/market')"
    >
      <div class="flex items-center gap-[8px]">
        <div class="h-[24px] w-[24px] flex-center rounded-full bg-[#3B5998]">
          <div i-carbon:analytics class="text-[12px] text-white"></div>
        </div>

        <span class="text-[14px] font-bold text-[#3B5998] tracking-tight">每日行情</span>
        <span class="text-[12px] text-[#999] ml-[4px]">最新行情如何，来看看吧！</span>
      </div>

      <div class="flex items-center text-[#3B5998]">
        <span class="text-[12px]">查看详情</span>
        <div i-carbon:chevron-right class="text-[16px]"></div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
/* 这里的样式可以精简，大部分由 UnoCSS 完成 */
:deep(.van-swipe__indicator) {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
</style>
