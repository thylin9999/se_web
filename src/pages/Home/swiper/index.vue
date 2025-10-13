<script setup lang="ts">
// const common = useCommonStore()
import t1 from '~/assets/images/home/notice.png'

const carouselList = ref<any>([])
const router = useRouter()
const common = useCommonStore()
function toPage(path: string) {
  router.push(path)
}
async function fetchGetCarousels() {
  const res = await getCarousels()
  if (res.code === 200)
    carouselList.value = res.data?.data ?? []
}
onMounted(() => {
  fetchGetCarousels()
})
</script>

<template>
  <div class="relative w-[100%] w-full flex-col px-[10px]">
    <div class="h-[123px] h-full w-full overflow-hidden rounded-2">
      <!--            <div class="m-auto h-[120px] w-full rounded-[8px]"> -->
      <!--              <img class="h-full w-full" :src="active" alt="" @click="toPage('/market')" /> -->
      <!--            </div> -->
      <van-swipe class="m-auto h-[100%] w-[100%]" :autoplay="3000" indicator-color="#C7162E">
        <van-swipe-item v-for="(item, index) in carouselList" :key="index">
          <van-image
            class="img-cover"
            :src="`${common.config.img_url}${item.image}`"
          />
        </van-swipe-item>
      </van-swipe>
    </div>
    <div class="my-[10px] flex-between-center rounded-3 bg-white" @click="toPage('/market')">
      <div class="flex items-center p-[10px] p-l-[6px]">
        <img class="mr-[4px] h-[16px]" :src="t1" alt="" />
        <span class="text-[#676769]">最新行情如何，查看詳情來看看吧！</span>
      </div>
      <div class="more-text p-[4px] px-[14px] text-xs text-[#676769]">
        >
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep(.van-image__img){
   border-radius: 0px;
}
.more-text{
  //border-top-left-radius: 10px;
  //border-bottom-left-radius: 10px;
}
</style>
