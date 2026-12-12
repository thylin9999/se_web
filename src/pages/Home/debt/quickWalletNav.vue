<script setup lang="ts">
const router = useRouter()

const navList = [
  { name: '入金', hint: '存入資金', path: '/my/deposit' },
  { name: '出金', hint: '提取資金', path: '/my/withdraw' },
  { name: '詳情', hint: '交易紀錄', path: '/my/tradeRecord' },
  { name: '帳單', hint: '資金變動', path: '/my/ledgerRecord' },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <section class="sp-menu">
    <button
      v-for="item in navList"
      :key="item.path"
      type="button"
      class="sp-menu__row"
      @click="toPage(item.path)"
    >
      <span>
        <strong>{{ item.name }}</strong>
        <em>{{ item.hint }}</em>
      </span>
      <i>›</i>
    </button>
  </section>
</template>

<style scoped lang="scss">
.sp-menu {
  background: #fff;

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 14px 16px;
    text-align: left;
    background: #fff;
    border: none;
    border-bottom: 1px solid #EEEFF1;
    cursor: pointer;

    &:active {
      background: #F3F4F6;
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
      line-height: 1;
    }
  }
}
</style>
