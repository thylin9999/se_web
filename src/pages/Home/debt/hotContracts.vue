<script setup lang="ts">
const { t } = useI18n()
import goldImg from '~/assets/images/home/contracts/gold.jpg'
import oilImg from '~/assets/images/home/contracts/oil.jpg'
import forexImg from '~/assets/images/home/contracts/forex.jpg'

const router = useRouter()

const contracts = computed(() => [
  {
    name: t('trade.room4.contract'),
    pair: t('trade.room4.pair'),
    duration: t('trade.room4.duration'),
    tags: [t('home.liquidity'), t('home.t0Trade')],
    image: goldImg,
    chartColor: '#FF6600',
    chartPath: 'M2 18 L8 14 L14 16 L20 10 L26 12 L32 6 L38 8',
  },
  {
    name: t('trade.room3.contract'),
    pair: t('trade.room3.pair'),
    duration: t('trade.room3.duration'),
    tags: [t('home.liquidity'), t('home.t0Trade')],
    image: oilImg,
    chartColor: '#22c55e',
    chartPath: 'M2 16 L8 12 L14 14 L20 8 L26 10 L32 14 L38 6',
  },
  {
    name: t('trade.room2.contract'),
    pair: t('trade.room2.pair'),
    duration: t('trade.room2.duration'),
    tags: [t('home.liquidity'), t('home.t0Trade')],
    image: forexImg,
    chartColor: '#FF6600',
    chartPath: 'M2 14 L8 16 L14 10 L20 12 L26 8 L32 10 L38 4',
  },
])

function toTrade() {
  router.push('/trade')
}
</script>

<template>
  <div class="hot-contracts">
    <div class="hot-contracts__header">
      <div class="hot-contracts__title-wrap">
        <div i-carbon:fire class="hot-contracts__fire"></div>
        <span class="hot-contracts__title">{{ t('home.hotContracts') }}</span>
      </div>
      <span class="hot-contracts__more" @click="toTrade">
        {{ t('home.moreContracts') }}
        <div i-carbon:chevron-right class="text-[14px]"></div>
      </span>
    </div>

    <div
      v-for="(item, index) in contracts"
      :key="index"
      class="contract-card"
      @click="toTrade"
    >
      <div class="contract-card__thumb">
        <img :src="item.image" alt="" />
      </div>

      <div class="contract-card__body">
        <div class="contract-card__top">
          <div class="contract-card__info">
            <div class="contract-card__name-row">
              <span class="contract-card__name">{{ item.name }}</span>
              <span class="contract-card__pair">{{ item.pair }}</span>
            </div>
            <p class="contract-card__duration">
              {{ item.duration }}
            </p>
            <div class="contract-card__tags">
              <span v-for="tag in item.tags" :key="tag" class="contract-card__tag">
                <div i-carbon:checkmark-filled class="text-[10px]"></div>
                {{ tag }}
              </span>
            </div>
          </div>

          <svg class="contract-card__chart" viewBox="0 0 40 20" preserveAspectRatio="none">
            <path
              :d="item.chartPath"
              fill="none"
              :stroke="item.chartColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <button class="contract-card__btn" type="button" @click.stop="toTrade">
          {{ t('home.enterWarehouse') }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.hot-contracts {
  margin: 12px 15px 14px;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  &__title-wrap {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  &__fire {
    font-size: 18px;
    color: #ff6600;
  }

  &__title {
    font-size: 18px;
    font-weight: 700;
    color: #222;
  }

  &__more {
    display: flex;
    align-items: center;
    gap: 2px;
    font-size: 13px;
    color: #999;
    cursor: pointer;

    &:active {
      opacity: 0.75;
    }
  }
}

.contract-card {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  padding: 14px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
  cursor: pointer;

  &:active {
    opacity: 0.92;
  }

  &__thumb {
    flex-shrink: 0;
    width: 80px;
    height: 80px;
    overflow: hidden;
    border-radius: 12px;
    background: #faf7f2;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      image-rendering: -webkit-optimize-contrast;
    }
  }

  &__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  &__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }

  &__name-row {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  &__name {
    font-size: 16px;
    font-weight: 700;
    color: #222;
  }

  &__pair {
    padding: 1px 6px;
    font-size: 10px;
    color: #999;
    background: #f5f5f5;
    border-radius: 4px;
  }

  &__duration {
    margin-top: 4px;
    font-size: 12px;
    color: #666;
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 6px;
  }

  &__tag {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-size: 10px;
    color: #999;
  }

  &__chart {
    flex-shrink: 0;
    width: 56px;
    height: 28px;
    margin-top: 4px;
  }

  &__btn {
    width: 100%;
    margin-top: 10px;
    padding: 9px 10px;
    font-size: 12px;
    font-weight: 600;
    color: #fff;
    background: linear-gradient(90deg, #ff9955 0%, #ff6600 100%);
    border: none;
    border-radius: 999px;
    box-shadow: 0 4px 12px rgba(255, 102, 0, 0.25);
  }
}
</style>
