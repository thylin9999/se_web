<script setup lang="ts">
const router = useRouter()
const common = useCommonStore()

const navList = [
  {
    name: '即時交易',
    desc: '金屬外匯',
    path: '/trade',
    icon: 'i-carbon:currency',
  },
  {
    name: '穩健定期',
    desc: '靈活增值',
    path: '/deposit',
    icon: 'i-carbon:time',
  },
  {
    name: '市場走勢',
    desc: '實時行情',
    path: '/market',
    icon: 'i-carbon:chart-line-data',
  },
  {
    name: '專屬客服',
    desc: '隨時協助',
    path: '/customer',
    icon: 'i-carbon:headset',
  },
]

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
    <button
      v-for="(item, index) in navList"
      :key="index"
      type="button"
      class="category-nav__item"
      @click="toPage(item.path)"
    >
      <div class="category-nav__icon">
        <div :class="item.icon" class="category-nav__glyph"></div>
      </div>
      <strong>{{ item.name }}</strong>
      <span>{{ item.desc }}</span>
    </button>
  </div>
</template>

<style scoped lang="scss">
.category-nav {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin: 12px 16px 0;
}

.category-nav__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 4px 10px;
  background: #fff;
  border: none;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0, 48, 135, 0.05);
  cursor: pointer;

  &:active {
    opacity: 0.86;
  }

  strong {
    margin-top: 8px;
    font-size: 12px;
    font-weight: 700;
    color: #003087;
    line-height: 1.2;
  }

  span {
    margin-top: 3px;
    font-size: 10px;
    color: #8A94A6;
  }
}

.category-nav__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #003087;
}

.category-nav__glyph {
  font-size: 20px;
  color: #FFC20E;
}
</style>
