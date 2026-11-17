<script setup lang="ts">
import banner1 from '~/assets/images/banner/ym1.jpg'
import banner2 from '~/assets/images/banner/ym2.jpg'
import banner3 from '~/assets/images/banner/ym3.png'
import banner4 from '~/assets/images/banner/ym4.jpg'

const carouselList = [
  {
    image: banner1,
    position: '88% 22%',
    kicker: '迎戰非農！',
    title: 'XAU/USD 極速期權',
    subtitle: '3分鐘決斷多空',
    desc: '全球金屬/外匯合約，7x24小時T+0交易',
  },
  {
    image: banner2,
    position: '82% 58%',
    title: '優越專屬服務',
    subtitle: '令您自在無憂',
  },
  {
    image: banner3,
    position: '42% 22%',
    title: '助您把握機遇',
    subtitle: '增值財富',
  },
  {
    image: banner4,
    position: '50% 28%',
    title: '息多多',
    subtitle: '外匯儲值回饋',
    highlight: '0.7%',
  },
]
</script>

<template>
  <div class="home-banner">
    <div class="home-banner__frame">
      <van-swipe
        class="home-banner__swipe"
        :autoplay="5000"
        :duration="500"
        indicator-color="#FFC20E"
      >
        <van-swipe-item v-for="(item, index) in carouselList" :key="index">
          <div class="home-banner__slide">
            <van-image
              class="home-banner__photo"
              block
              width="100%"
              height="100%"
              fit="cover"
              :src="item.image"
              :style="{ '--banner-pos': item.position }"
            />
            <div class="home-banner__copy">
              <p v-if="item.kicker" class="home-banner__kicker">
                {{ item.kicker }}
              </p>
              <h3>{{ item.title }}</h3>
              <p v-if="item.subtitle" class="home-banner__subtitle">
                {{ item.subtitle }}
                <em v-if="item.highlight">{{ item.highlight }}</em>
              </p>
              <p v-if="item.desc" class="home-banner__desc">
                {{ item.desc }}
              </p>
            </div>
          </div>
        </van-swipe-item>
      </van-swipe>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home-banner {
  width: 100%;
  padding: 0 16px;

  &__frame {
    width: 100%;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    border-radius: 16px;
    box-shadow: 0 12px 28px rgba(0, 24, 72, 0.28);
  }

  &__swipe,
  &__slide {
    width: 100%;
    height: 100%;
  }

  &__slide {
    position: relative;
  }

  &__photo {
    :deep(.van-image__img) {
      object-position: var(--banner-pos, center);
    }
  }

  &__copy {
    position: absolute;
    left: 10px;
    bottom: 22px;
    z-index: 1;
    display: flex;
    flex-direction: column;
    width: auto;
    max-width: 50%;
    padding: 8px 10px;
    background: rgba(246, 244, 238, 0.4);
    border-radius: 10px;
    backdrop-filter: blur(5px);
  }

  &__kicker {
    margin: 0 0 4px;
    color: #003087;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.4px;
  }

  h3 {
    margin: 0;
    color: #00256A;
    font-size: 16px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: 0.2px;
    word-break: keep-all;
    text-shadow: 0 1px 8px rgba(246, 244, 238, 0.85);
  }

  &__subtitle {
    margin: 6px 0 0;
    color: #1a3a6b;
    font-size: 14px;
    font-weight: 700;
    line-height: 1.35;

    em {
      margin-left: 4px;
      color: #B8860B;
      font-style: normal;
    }
  }

  &__desc {
    margin: 8px 0 0;
    color: rgba(0, 37, 106, 0.72);
    font-size: 11px;
    line-height: 1.4;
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
    width: 14px;
    border-radius: 99px;
    opacity: 1;
  }

  :deep(.van-swipe__indicators) {
    bottom: 10px;
    padding: 4px 8px;
    background: rgba(0, 37, 106, 0.28);
    border-radius: 99px;
  }
}

@media (max-width: 360px) {
  .home-banner h3 {
    font-size: 16px;
  }

  .home-banner__subtitle {
    font-size: 13px;
  }
}
</style>
