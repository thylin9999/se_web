<script setup lang="ts">
import swiper from '../swiper/index.vue'
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import detailBtnVue from './detailBtn.vue'

// import walletNav from './walletNav.vue'
import news from '~/pages/Home/news/index.vue'
import lineChart from '~/pages/market/lineChart.vue'

// import bgVideo from '~/assets/images/user/user-bg.png'
</script>

<template>
  <div class="header-bg top-box w-full flex flex-col pb-[0px]">
    <!--    <video autoplay muted loop class="absolute w-full h-full" id="background-video"> -->
    <!--      <source :src="bgVideo" type="video/mp4"> -->
    <!--      Your browser does not support the video tag. -->
    <!--    </video> -->
    <div
      class="z-1000 h-[65px] w-full bg-top-cover"
    >
      <headerTitle />
    </div>
    <swiper />
    <detailBtnVue />
    <news />
    <tradeNav />
    <!--    <walletNav /> -->

    <div class="mb-[0px] bg-white pl-[10px] pr-[10px] pt-[20px]">
      <span class="dot pl-[15px] line-height-[0px]">市場趨勢</span>
      <lineChart />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.header-bg {
  //background-image: linear-gradient(to bottom, #FFA620 0%, #F3C8AA 50%, #F6F7FA 100%);
  //height: 90%;
  position: relative;
  background-size: 100% 100%;
}

.top-box {
  position: relative;
}

.top-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 90%;
  //background-image: linear-gradient(90deg, rgba(255, 140, 62, 1) 0%, rgba(255, 85, 69, 1) 43%, rgba(254, 77, 78, 1) 100%);
  //z-index: 1;
}
</style>
