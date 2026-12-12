<script setup lang="ts">
defineProps({
  noBg: {
    type: Boolean,
    default: false,
  },
  /** 白底區列表行（我的 Tab） */
  sheetMode: {
    type: Boolean,
    default: false,
  },
})

const router = useRouter()
const navList = [
  { name: '入金', hint: '存入資金', path: '/my/deposit', icon: 'i-carbon:download' },
  { name: '出金', hint: '提取資金', path: '/my/withdraw', icon: 'i-carbon:upload' },
  { name: '交易', hint: '交易紀錄', path: '/my/tradeRecord', icon: 'i-carbon:chart-bar' },
  { name: '帳單', hint: '資金變動', path: '/my/ledgerRecord', icon: 'i-carbon:wallet' },
]

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <section v-if="sheetMode" class="sp-menu">
    <p class="sp-menu__kicker">
      資金
    </p>
    <button
      v-for="item in navList"
      :key="item.path"
      type="button"
      class="sp-menu__row"
      @click="toPage(item.path)"
    >
      <span class="sp-menu__icon" :class="item.icon"></span>
      <span class="sp-menu__text">
        <strong>{{ item.name }}</strong>
        <em>{{ item.hint }}</em>
      </span>
      <i>›</i>
    </button>
  </section>

  <div v-else class="quick-nav w-full" :class="{ 'quick-nav--plain': noBg }">
    <div class="quick-nav__grid">
      <div
        v-for="(item, index) in navList"
        :key="index"
        class="quick-nav__item"
        @click="toPage(item.path)"
      >
        <div class="icon-circle">
          <div class="icon-inner">
            <div :class="item.icon" class="icon-glyph"></div>
          </div>
        </div>
        <span class="quick-nav__label">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.sp-menu {
  background: #fff;

  &__kicker {
    margin: 0;
    padding: 16px 16px 8px;
    color: #8A8F98;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.4px;
  }

  &__row {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 12px;
    align-items: center;
    width: 100%;
    padding: 14px 16px;
    text-align: left;
    background: #fff;
    border: none;
    border-top: 1px solid #EEEFF1;
    cursor: pointer;

    &:active {
      background: #F3F4F6;
    }
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    font-size: 20px;
    color: #D0121A;
    background: #FCE8E9;
    border-radius: 4px;
  }

  &__text {
    min-width: 0;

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
  }

  &__row i {
    color: #D0121A;
    font-size: 22px;
    font-style: normal;
  }
}

.quick-nav {
  padding: 20px 16px 22px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 14px rgba(208, 18, 26, 0.06);

  &--plain {
    padding: 20px 10px 22px;
    border-radius: 0;
    box-shadow: none;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0 8px;
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
  }

  &__label {
    margin-top: 10px;
    font-size: 14px;
    line-height: 1.2;
    color: #333;
    white-space: nowrap;
  }
}

.icon-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 68px;
  height: 68px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 4px 14px rgba(208, 18, 26, 0.14);
}

.icon-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 4px;
  background: #D0121A;
}

.icon-glyph {
  font-size: 24px;
  color: #fff;
}
</style>
