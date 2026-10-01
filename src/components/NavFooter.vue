<script setup lang="ts">
const { t } = useI18n()
const common = useCommonStore()
const route = useRoute()
const router = useRouter()

const navList = computed(() => [
  { name: t('nav.home'), path: '/', icon: 'i-carbon:home' },
  { name: t('nav.trade'), path: '/trade', icon: 'i-carbon:wallet' },
  { name: t('nav.service'), path: '/customer', icon: 'i-carbon:chat', type: 'link' },
  { name: t('nav.news'), path: '/zixun', icon: 'i-carbon:book' },
  { name: t('nav.mine'), path: '/my', icon: 'i-carbon:user' },
])

function isActive(item: (typeof navList.value)[number]) {
  if (item.path === '/')
    return route.path === '/'
  return route.path === item.path || route.path.startsWith(`${item.path}/`)
}

function toPage(path: string) {
  if (path === '/customer')
    window.location.href = common.config.kefu_link
  else
    router.push(path)
}
</script>

<template>
  <div class="tab-bar">
    <div class="tab-bar__inner">
      <div
        v-for="(item, index) in navList"
        :key="index"
        class="tab-bar__item"
        :class="{ 'tab-bar__item--active': isActive(item) }"
        @click="toPage(item.path)"
      >
        <div class="tab-bar__icon-wrap">
          <svg class="tab-bar__ring" viewBox="0 0 40 40" aria-hidden="true">
            <circle
              class="tab-bar__ring-circle"
              cx="20"
              cy="20"
              r="17"
              pathLength="100"
            />
          </svg>
          <div :class="item.icon" class="tab-bar__glyph"></div>
        </div>
        <span class="tab-bar__label">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.tab-bar {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1000;
  padding-bottom: env(safe-area-inset-bottom);
  background: #fff;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 -4px 16px rgba(255, 102, 0, 0.06);

  &__inner {
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    height: 56px;
    padding: 0 6px;
  }

  &__item {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 0;
    padding-bottom: 4px;
    cursor: pointer;

    &:active {
      opacity: 0.82;
    }

    &--active {
      .tab-bar__ring-circle {
        opacity: 1;
        animation: tab-ring-draw 1s ease forwards;
      }

      .tab-bar__glyph {
        color: #ff6600;
      }

      .tab-bar__label {
        color: #ff6600;
        font-weight: 600;
      }
    }
  }

  &__icon-wrap {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
  }

  &__ring {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  &__ring-circle {
    fill: none;
    stroke: #ff6600;
    stroke-width: 2.2;
    stroke-linecap: round;
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
    opacity: 0;
    transform: rotate(-90deg);
    transform-origin: 50% 50%;
  }

  &__glyph {
    position: relative;
    z-index: 1;
    font-size: 22px;
    color: #666;
    transition: color 0.2s ease;
  }

  &__label {
    margin-top: 2px;
    font-size: 11px;
    line-height: 1.2;
    color: #666;
    transition: color 0.2s ease;
  }
}

@keyframes tab-ring-draw {
  from {
    stroke-dashoffset: 100;
    opacity: 1;
  }

  to {
    stroke-dashoffset: 0;
    opacity: 1;
  }
}
</style>
