<script setup lang="ts">
import banner1 from '~/assets/images/banner/banner1.png'
import banner2 from '~/assets/images/banner/banner2.png'
import banner3 from '~/assets/images/banner/banner3.png'
import banner4 from '~/assets/images/banner/banner4.png'

const carouselList = ref([
  { image: banner1 },
  { image: banner2 },
  { image: banner3 },
  { image: banner4 },
])
</script>

<template>
  <div class="home-banner">
    <div class="home-banner__frame">
      <van-swipe class="home-banner__swipe" :autoplay="5000" indicator-color="#ffffff">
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
  </div>
</template>

<style scoped lang="scss">
.home-banner {
  width: 100%;
  max-width: 100%;
  overflow: hidden;

  &__frame {
    width: 100%;
    max-width: 100%;
    aspect-ratio: 1024 / 438;
    overflow: hidden;
  }

  &__swipe {
    width: 100%;
    max-width: 100%;
    height: 100%;
    overflow: hidden;
  }

  :deep(.van-swipe__track) {
    max-width: 100%;
  }

  :deep(.van-swipe-item),
  :deep(.van-image),
  :deep(.van-image__img) {
    width: 100%;
    height: 100%;
  }

  :deep(.van-swipe__indicator) {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    opacity: 0.45;
  }

  :deep(.van-swipe__indicator--active) {
    opacity: 1;
  }

  :deep(.van-swipe__indicators) {
    bottom: 8px;
  }
}
</style>
