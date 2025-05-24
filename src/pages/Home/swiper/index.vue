<script setup lang="ts">
// const common = useCommonStore()
import t1 from '~/assets/images/home/t1.png'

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
  <div class="relative mt-[0px] w-full flex-col rounded-5 px-[15px]">
    <div class="hangqing-box w-full rounded-3 bg-white py-[10px]">
      <!--            <div class="m-auto h-[120px] w-full rounded-[8px]"> -->
      <!--              <img class="h-full w-full" :src="active" alt="" @click="toPage('/market')" /> -->
      <!--            </div> -->
      <van-swipe class="m-auto h-[120px] w-[94%] rounded-[8px]" :autoplay="3000" indicator-color="#CE0058">
        <van-swipe-item v-for="(item, index) in carouselList" :key="index" class="rounded-[8px] bg-primary">
          <van-image
            class="img-cover rounded-[8px]"
            :src="`${common.config.img_url}${item.image}`"
          />
          <span>{{ item.image }}</span>
        </van-swipe-item>
      </van-swipe>
    </div>
    <div class="flex-between-center rounded-3 bg-white p-b-[10px]" @click="toPage('/market')">
      <div class="flex items-center p-[10px] p-l-[6px]">
        <img class="mr-[4px] h-[16px]" :src="t1" alt="" />
        最新行情如何，<span class="text-[#D3297E]">查看详情</span> 来看看吧！
      </div>
      <div class="more-text p-[4px] px-[14px] text-xs text-[#000]">
        >
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep(.van-image__img){
   border-radius: 8px;
}
.hangqing-box{
  overflow:hidden;
  //background: linear-gradient(#edeefd 0%, #f1f1fe 7.25%, #f7f6fd 12.46%, #fff 19.26%, #fff 100%);

}
.more-text{
  border-top-left-radius: 10px;
  border-bottom-left-radius: 10px;
}
</style>
