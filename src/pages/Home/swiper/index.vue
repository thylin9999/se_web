<script setup lang="ts">
import banner1 from '~/assets/images/banner/banner1.png'
import banner2 from '~/assets/images/banner/banner2.png'
import banner3 from '~/assets/images/banner/banner3.png'
import banner4 from '~/assets/images/banner/banner4.png'

const router = useRouter()

function toPage(path: string) {
  router.push(path)
}

// 使用本地轮播图数据
const carouselList = ref([
  { image: banner1 },
  { image: banner2 },
  { image: banner3 },
  { image: banner4 },
])

// 原接口请求先暂时注释
// const common = useCommonStore()
// async function fetchGetCarousels() {
//   const res = await getCarousels()
//   if (res.code === 200)
//     carouselList.value = res.data?.data ?? []
// }
// onMounted(() => {
//   fetchGetCarousels()
// })
</script>

<template>
  <div class="relative mt-[10px] w-full flex-col px-[15px]">
    <div class="w-full overflow-hidden rounded-4">
      <van-swipe class="m-auto h-[100%] w-[100%]" :autoplay="3000" indicator-color="#B3D2F9">
        <van-swipe-item v-for="(item, index) in carouselList" :key="index">
          <van-image
            class="img-cover"
            :src="item.image"
          />
        </van-swipe-item>
      </van-swipe>
    </div>

    <div class="flex-between-center rounded-3 bg-white" @click="toPage('/market')">
      <div class="flex items-center p-[10px] p-l-[6px]">
        ➡️️️ 欲查看最新走勢 ，<span class="text-[#000]"></span>➡️️️ 快来看看吧！
      </div>
      <div class="more-text p-[4px] px-[14px] text-xs text-[#000]">
        >
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep(.van-image__img) {
  border-radius: 8px;
}

.more-text {
  border-top-left-radius: 10px;
  border-bottom-left-radius: 10px;
}
</style>
