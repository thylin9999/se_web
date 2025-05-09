<script setup lang="ts">
import swiper from '../swiper/index.vue'
import headerTitle from './headerTitle.vue'
import tradeNav from './tradeNav.vue'
import detailBtnVue from './detailBtn.vue'
import walletNav from './walletNav.vue'

// import bgVideo from '~/assets/images/user/user-bg.png'
</script>

<template>
  <div class="header-bg top-box w-full flex flex-col pb-[10px]">
    <!--  <div class="header-bg top-box relative w-full flex flex-col pb-[10px]" :style="{ backgroundImage: `url(${bgVideo})` }"> -->
    <!--    <video autoplay muted loop class="absolute w-full h-full" id="background-video"> -->
    <!--      <source :src="bgVideo" type="video/mp4"> -->
    <!--      Your browser does not support the video tag. -->
    <!--    </video> -->
    <div
      class="h-[65px] w-full bg-top-cover"
    >
      <headerTitle />
    </div>
    <div class="mx-auto my-[10px] w-[90%] rounded-2 bg-[#FFF6E4] py-[8px]">
      <detailBtnVue />
      <swiper />
    </div>
    <div class="m-auto w-[90%] rounded-3 bg-[#fff] px-[10px]">
      <tradeNav />
      <walletNav />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.header-bg {
  //background-image: linear-gradient(to bottom, #0495C3 0%,#75C3DD 43%, #F5F7FB 100%);
  //height: 40%;
  background-image: url("../../../assets/images/home/home_top_bg.jpg");
  position: relative;
  background-size: 100% 80%;
  background-repeat: no-repeat;
}

.top-box {
  position: relative;
}

//.top-box::before {
//  content: '';
//  position: absolute;
//  top: 0;
//  left: 0;
//  right: 0;
//  height: 90%;
//  //background-image: linear-gradient(90deg, rgba(255, 140, 62, 1) 0%, rgba(255, 85, 69, 1) 43%, rgba(254, 77, 78, 1) 100%);
//  //z-index: 1;
//}
</style>
