<script setup lang="ts">
const router = useRouter()

const items = [
  { id: 12, title: '回饋活動', subtitle: '入金好禮與活動說明' },
  { id: 13, title: '投資提示', subtitle: '了解市場風險' },
  { id: 16, title: '謹防詐騙', subtitle: '守護資金安全' },
]

function toDetail(item: typeof items[number]) {
  router.push(`/home/news/detail?id=${item.id}&title=${item.title}`)
}
</script>

<template>
  <section class="sp-info">
    <p class="sp-info__kicker">
      服務資訊
    </p>
    <button
      v-for="item in items"
      :key="item.id"
      type="button"
      class="sp-info__row"
      @click="toDetail(item)"
    >
      <span>
        <strong>{{ item.title }}</strong>
        <em>{{ item.subtitle }}</em>
      </span>
      <i>›</i>
    </button>
  </section>
</template>

<style scoped lang="scss">
.sp-info {
  margin: 12px 0 0;
  padding: 0 16px;
  background: #fff;
  border-top: 1px solid #E6E8EB;
  border-bottom: 1px solid #E6E8EB;

  &__kicker {
    margin: 0;
    padding: 14px 0 8px;
    color: #8A8F98;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.4px;
  }

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 14px 0;
    text-align: left;
    background: transparent;
    border: none;
    border-top: 1px solid #EEEFF1;
    cursor: pointer;

    &:active {
      opacity: 0.85;
    }

    strong {
      display: block;
      color: #1C1C1C;
      font-size: 15px;
      font-weight: 700;
    }

    em {
      display: block;
      margin-top: 2px;
      color: #8A8F98;
      font-size: 12px;
      font-style: normal;
    }

    i {
      color: #D0121A;
      font-size: 22px;
      font-style: normal;
    }
  }
}
</style>
