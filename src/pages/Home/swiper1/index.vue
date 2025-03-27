<script setup lang="ts">
import Banner1 from '~/assets/images/home/home_bg4.png'
import Banner2 from '~/assets/images/home/home_bg2.png'
import Banner3 from '~/assets/images/home/home_bg3.png'
import Banner4 from '~/assets/images/home/home_bg1.png'

const carouselList = ref<any>([])
const common = useCommonStore()
async function fetchGetCarousels() {
  // const res = await getCarousels()
  // if (res.code === 200)
  // carouselList.value = res.data?.data ?? []
  // console.log( carouselList.value )
  carouselList.value = [
    {
      image: Banner1,
    },
    {
      image: Banner3,
    },
    {
      image: Banner2,
    },
    {
      image: Banner4,
    },
  ]
}
onMounted(() => {
  fetchGetCarousels()
})
</script>

<template>
  <div class="mt-[4px] h-full w-full flex-center p-b[10px] p-t[0]">
    <van-swipe class="h-[383px] w-full" :autoplay="3000" indicator-color="#269E89">
      <van-swipe-item v-for="(item, index) in carouselList" :key="index" class="bg-primary">
        <van-image
          class="img-cover"
          :src="`${item.image}`"
        />
        <!--        <span>{{ item.image }}</span> -->
      </van-swipe-item>
    </van-swipe>
    <div class="tit absolute z-1000 text-[#fff]">
      多重尊享禮遇，助您實現豐盛人生
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep(.van-image__img){
   //border-radius: 8px;
}
:deep(.swipe__track){
    width: 100%;
}
.tit{
  font-family: PingFangSC-Medium;
  font-size: 14px;
  color: #E72A10;
  letter-spacing: 0;
  text-align: center;
  text-shadow: 0 1px 0 #FFFFFF;
  font-weight: 500;
  bottom: -4px;

  height: 40px;
  line-height: 26px;
  width: 90%;
  border-radius: 10px;

  background-color: #FEEEEF;
  overflow: hidden;
}
.tit::after{
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 120%;
  height: 50%;
  background: white; /* 这里可以换成你的页面背景色 */
  border-radius: 50% 50% 0 0;
  transform: translateX(-50%);
}
</style>
