<script setup lang="ts">
const router = useRouter()

const contracts = [
  {
    name: '國際黃金',
    pair: 'XAU/USD',
    duration: '3 分鐘期權',
    meta: '高流動性 · T+0',
    icon: 'i-carbon:chart-candlestick',
  },
  {
    name: '原油期貨',
    pair: 'USOIL',
    duration: '3 分鐘交割',
    meta: '高流動性 · T+0',
    icon: 'i-carbon:oil-field',
  },
  {
    name: '歐元／美元',
    pair: 'EUR/USD',
    duration: '極速指數',
    meta: '高流動性 · T+0',
    icon: 'i-carbon:currency',
  },
]

function toTrade() {
  router.push('/trade')
}
</script>

<script lang="ts">
/** 避免 UnoCSS 掃描不到動態 icon class */
export default {}
</script>

<template>
  <section class="sp-hot">
    <div class="sp-hot__head">
      <div>
        <p class="sp-hot__kicker">
          熱門
        </p>
        <h2 class="sp-hot__title">
          極速合約
        </h2>
      </div>
      <button type="button" class="sp-hot__link" @click="toTrade">
        全部
      </button>
    </div>

    <button
      v-for="(item, index) in contracts"
      :key="item.pair"
      type="button"
      class="sp-hot__row"
      @click="toTrade"
    >
      <span class="sp-hot__index">{{ String(index + 1).padStart(2, '0') }}</span>
      <span class="sp-hot__icon" :class="item.icon"></span>
      <span class="sp-hot__main">
        <span class="sp-hot__name-row">
          <strong>{{ item.name }}</strong>
          <em>{{ item.pair }}</em>
        </span>
        <span class="sp-hot__sub">{{ item.duration }} · {{ item.meta }}</span>
      </span>
      <i class="sp-hot__chev">›</i>
    </button>

    <div class="sp-hot__foot">
      <button type="button" class="sp-hot__cta" @click="toTrade">
        進入交易大廳
      </button>
    </div>
  </section>
</template>

<style scoped lang="scss">
.sp-hot {
  width: 100%;
  max-width: 100%;
  padding: 0 0 20px;
  overflow: hidden;
  background: #fff;
  border-top: 1px solid #E6E8EB;

  &__head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding: 16px 16px 10px;
  }

  &__kicker {
    margin: 0;
    color: #8A8F98;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.4px;
  }

  &__title {
    margin: 4px 0 0;
    color: #1C1C1C;
    font-size: 17px;
    font-weight: 700;
  }

  &__link {
    padding: 4px 0;
    color: #D0121A;
    font-size: 13px;
    font-weight: 600;
    background: none;
    border: none;
    cursor: pointer;
  }

  &__row {
    display: grid;
    grid-template-columns: auto auto 1fr auto;
    align-items: center;
    gap: 10px;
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

  &__index {
    min-width: 22px;
    color: #D0121A;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.5px;
  }

  &__icon {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    font-size: 20px;
    color: #D0121A;
    background: #FCE8E9;
    border-radius: 4px;
  }

  &__main {
    min-width: 0;
  }

  &__name-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;

    strong {
      color: #1C1C1C;
      font-size: 15px;
      font-weight: 700;
    }

    em {
      padding: 1px 6px;
      color: #A50E14;
      font-size: 10px;
      font-weight: 600;
      font-style: normal;
      background: #FCE8E9;
      border-radius: 4px;
    }
  }

  &__sub {
    display: block;
    margin-top: 4px;
    color: #8A8F98;
    font-size: 12px;
    line-height: 1.35;
  }

  &__chev {
    color: #D0121A;
    font-size: 22px;
    font-style: normal;
    line-height: 1;
  }

  &__foot {
    padding: 14px 16px 0;
  }

  &__cta {
    width: 100%;
    padding: 12px;
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.5px;
    background: #D0121A;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
