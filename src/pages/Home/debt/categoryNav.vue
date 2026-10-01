<script setup lang="ts">
const { t } = useI18n()
const router = useRouter()
const common = useCommonStore()

const navList = computed(() => [
  { name: t('nav.trade'), path: '/trade', icon: 'i-carbon:currency' },
  { name: t('nav.deposit'), path: '/deposit', icon: 'i-carbon:time' },
  { name: t('nav.trend'), path: '/market', icon: 'i-carbon:chart-line-data' },
  { name: t('nav.service'), path: '/customer', icon: 'i-carbon:headset' },
])

function toPage(path: string) {
  if (path === '/customer') {
    window.location.href = common.config.kefu_link
    return
  }
  router.push(path)
}
</script>

<template>
  <div class="category-nav">
    <div
      v-for="(item, index) in navList"
      :key="index"
      class="category-nav__item"
      @click="toPage(item.path)"
    >
      <div class="category-nav__icon">
        <div :class="item.icon" class="category-nav__glyph"></div>
      </div>
      <p class="category-nav__name">
        {{ item.name }}
      </p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.category-nav {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0 6px;
  padding: 8px 8px 4px;

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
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
    border-radius: 14px;
    background: linear-gradient(145deg, #fff7f0 0%, #ffe8d6 100%);
    box-shadow: inset 0 0 0 1px rgba(255, 102, 0, 0.08);
  }

  &__glyph {
    font-size: 22px;
    color: #ff6600;
  }

  &__name {
    margin-top: 4px;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.2;
    color: #222;
    text-align: center;
  }
}
</style>
