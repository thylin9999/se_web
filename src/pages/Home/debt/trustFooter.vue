<script setup lang="ts">
const router = useRouter()

const items = [
  {
    id: 12,
    title: '回饋活動',
    desc: '入金好禮待領',
    icon: 'i-carbon:gift',
  },
  {
    id: 13,
    title: '投資提示',
    desc: '了解市場風險',
    icon: 'i-carbon:information-filled',
  },
  {
    id: 16,
    title: '謹防詐騙',
    desc: '守護資金安全',
    icon: 'i-carbon:security',
  },
]

function toDetail(item: typeof items[number]) {
  router.push(`/home/news/detail?id=${item.id}&title=${item.title}`)
}
</script>

<template>
  <div class="insight-row">
    <button
      v-for="(item, index) in items"
      :key="index"
      type="button"
      class="insight-card"
      @click="toDetail(item)"
    >
      <div :class="item.icon" class="insight-card__icon"></div>
      <strong>{{ item.title }}</strong>
      <span>{{ item.desc }}</span>
    </button>
  </div>
</template>

<style scoped lang="scss">
.insight-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 12px 16px 0;
}

.insight-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 102px;
  padding: 12px 10px;
  color: #003087;
  text-align: left;
  background: #fff;
  border: none;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0, 48, 135, 0.05);
  cursor: pointer;

  &:active {
    opacity: 0.86;
  }

  &:first-child {
    background: linear-gradient(180deg, #FFF4C4 0%, #fff 62%);
  }

  &__icon {
    font-size: 22px;
    color: #003087;
  }

  strong {
    margin-top: 10px;
    font-size: 13px;
    font-weight: 700;
    line-height: 1.2;
  }

  span {
    margin-top: 4px;
    font-size: 11px;
    color: #8A94A6;
    line-height: 1.3;
  }
}
</style>
