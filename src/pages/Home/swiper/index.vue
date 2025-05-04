<script setup lang="ts">
// const common = useCommonStore()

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
  <div class="relative w-full flex-col px-[15px]">
    <div class="hangqing-box w-full rounded-3">
      <!--      <div class="flex-between-center bg-white p-b-[10px] p-t-[10px]"> -->
      <!--        <div class="p-l-[6px]"> -->
      <!--          行情聚焦 -->
      <!--        </div> -->
      <!--        <div class="more-text bg-[#0099E6] p-[4px] text-xs text-[#FFF]" @click="toPage('/market')"> -->
      <!--          查看更多 > -->
      <!--        </div> -->
      <!--      </div> -->
      <!--      <div class="m-auto h-[120px] w-full rounded-[8px]"> -->
      <!--        <img class="h-full w-full" :src="active" alt="" @click="toPage('/market')" /> -->
      <!--      </div> -->
      <van-swipe class="m-auto h-[120px] w-[98%] rounded-[8px]" :show-indicators="false" :autoplay="3000" indicator-color="#0099E6">
        <van-swipe-item v-for="(item, index) in carouselList" :key="index" class="rounded-[8px] bg-primary">
          <van-image
            class="img-cover rounded-[8px]"
            :src="`${common.config.img_url}${item.image}`"
          />
          <span>{{ item.image }}</span>
        </van-swipe-item>
      </van-swipe>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep(.van-image__img){
   border-radius: 8px;
}
.hangqing-box{
  overflow:hidden;
}
.more-text{
  border-top-left-radius: 10px;
  border-bottom-left-radius: 10px;
}
</style>
