<script setup lang="ts">
const route = useRoute()
const router = useRouter()

const navList = [
  {
    name: '主頁',
    path: '/',
    icon: 'i-carbon:home',
  },
  {
    name: '交易',
    path: '/trade',
    icon: 'i-carbon:wallet',
  },
  // TEMP: 旧客服入口暂停
  // {
  //   name: '客服',
  //   path: '/customer',
  //   icon: 'i-carbon:chat',
  //   type: 'link',
  // },
  {
    name: '新聞',
    path: '/zixun',
    icon: 'i-carbon:book',
  },
  {
    name: '我的',
    path: '/my',
    icon: 'i-carbon:user',
  },
]

function isActive(item: typeof navList[number]) {
  if (item.path === '/')
    return route.path === '/'
  return route.path === item.path || route.path.startsWith(`${item.path}/`)
}

function toPage(path: string) {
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
        <div :class="item.icon" class="tab-bar__glyph"></div>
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
  border-top: 1px solid #E6E8EB;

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
      box-shadow: inset 0 2px 0 #D0121A;

      .tab-bar__glyph,
      .tab-bar__label {
        color: #D0121A;
        font-weight: 700;
      }
    }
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
  }
}
</style>
