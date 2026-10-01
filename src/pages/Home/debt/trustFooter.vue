<script setup lang="ts">
const { t } = useI18n()
const router = useRouter()

const items = computed(() => [
  {
    id: 12,
    title: t('home.rebateNav'),
    icon: 'i-carbon:gift',
    color: '#FF6600',
    bg: '#fff7f0',
  },
  {
    id: 13,
    title: t('home.investTipNav'),
    icon: 'i-carbon:information-filled',
    color: '#3B82F6',
    bg: '#f0f7ff',
  },
  {
    id: 16,
    title: t('home.antiFraudNav'),
    icon: 'i-carbon:security',
    color: '#D97706',
    bg: '#fffbeb',
  },
])

function toDetail(item: (typeof items.value)[number]) {
  router.push(`/home/news/detail?id=${item.id}&title=${item.title}`)
}
</script>

<template>
  <div class="info-footer">
    <div class="info-footer__grid">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="info-footer__item"
        @click="toDetail(item)"
      >
        <div class="info-footer__icon" :style="{ background: item.bg }">
          <div :class="item.icon" class="info-footer__glyph" :style="{ color: item.color }"></div>
        </div>
        <p class="info-footer__title">
          {{ item.title }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.info-footer {
  margin: 8px 15px 0;
  padding: 8px 8px 6px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    cursor: pointer;

    &:active {
      opacity: 0.82;
    }
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    border-radius: 12px;
  }

  &__glyph {
    font-size: 26px;
    line-height: 1;
  }

  &__title {
    margin-top: 4px;
    font-size: 12px;
    font-weight: 600;
    color: #333;
  }
}
</style>
