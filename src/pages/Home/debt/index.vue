<script setup lang="ts">
import swiper from '../swiper/index.vue'
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import tradeNav1 from './tradeNav1.vue'
import detailBtnVue from './detailBtn.vue'

// import walletNav from './walletNav.vue'
import news from '~/pages/Home/news/index.vue'

// import bgVideo from '~/assets/images/user/user-bg.png'
</script>

<template>
  <div class="header-bg top-box w-full flex flex-col pb-[0px]">
    <!--    <video autoplay muted loop class="absolute w-full h-full" id="background-video"> -->
    <!--      <source :src="bgVideo" type="video/mp4"> -->
    <!--      Your browser does not support the video tag. -->
    <!--    </video> -->
    <div
      class="z-1000 h-[90px] w-full bg-top-cover"
    >
      <headerTitle />
    </div>

    <tradeNav />

<!--    <detailBtnVue />-->
    <swiper />
    <tradeNav1 />
    <news />

    <!--    <walletNav /> -->

    <!--    <div class="mb-[0px] bg-white pl-[10px] pr-[10px] pt-[20px]"> -->
    <!--      <span class="dot pl-[15px] line-height-[0px]">市場走勢</span> -->
    <!--      <lineChart /> -->
    <!--    </div> -->
  </div>
</template>

<style lang="scss" scoped>
.header-bg {
  background-image: url("../../../assets/images/home/top_bg.png");
  background-size: 100% 35%;
  position: relative;
  background-repeat: no-repeat;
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
}
</style>
