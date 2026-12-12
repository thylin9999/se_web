<script setup lang="ts">
const router = useRouter()

const navList = [
  {
    name: '即時交易',
    path: '/trade',
    no: '01',
  },
  {
    name: '定期',
    path: '/deposit',
    no: '02',
  },
  {
    name: '市場走勢',
    path: '/market',
    no: '03',
  },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <section class="sp-services">
    <p class="sp-services__kicker">
      業務
    </p>
    <div class="sp-services__row">
      <button
        v-for="item in navList"
        :key="item.path"
        type="button"
        class="sp-services__cell"
        @click="toPage(item.path)"
      >
        <span>{{ item.no }}</span>
        <strong>{{ item.name }}</strong>
      </button>
    </div>
  </section>
</template>

<style scoped lang="scss">
.sp-services {
  width: 100%;
  max-width: 100%;
  padding: 16px 16px 4px;
  overflow: hidden;

  &__kicker {
    margin: 0 0 8px;
    color: #8A8F98;
    font-size: 11px;
    letter-spacing: 1.6px;
  }

  &__row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    width: 100%;
    border-top: 1px solid #E6E8EB;
    border-bottom: 1px solid #E6E8EB;
  }

  &__cell {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    padding: 12px 8px;
    text-align: left;
    background: #fff;
    border: none;
    border-right: 1px solid #E6E8EB;
    cursor: pointer;

    &:last-child {
      border-right: none;
    }

    &:active {
      background: #F3F4F6;
    }

    span {
      color: #D0121A;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    strong {
      color: #1C1C1C;
      font-size: 13px;
      font-weight: 700;
      line-height: 1.25;
      word-break: keep-all;
    }
  }
}
</style>
