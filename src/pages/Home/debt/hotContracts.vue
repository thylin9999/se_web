<script setup lang="ts">
import goldImg from '~/assets/images/home/contracts/gold.jpg'
import oilImg from '~/assets/images/home/contracts/oil.jpg'
import forexImg from '~/assets/images/home/contracts/forex.jpg'

const router = useRouter()

const contracts = [
  {
    name: '國際黃金',
    pair: 'XAU/USD',
    duration: '3分鐘期權',
    tags: ['高流動性', 'T+0'],
    image: goldImg,
  },
  {
    name: '原油期貨',
    pair: 'USOIL',
    duration: '3分鐘交割',
    tags: ['高流動性', 'T+0'],
    image: oilImg,
  },
  {
    name: '歐元/美元',
    pair: 'EUR/USD',
    duration: '極速指數',
    tags: ['高流動性', 'T+0'],
    image: forexImg,
  },
]

function toTrade() {
  router.push('/trade')
}
</script>

<template>
  <div class="hot-contracts">
    <div class="hot-contracts__header">
      <div>
        <p class="hot-contracts__kicker">
          Markets
        </p>
        <h3>今日關注</h3>
      </div>
      <button type="button" class="hot-contracts__more" @click="toTrade">
        全部品種
      </button>
    </div>

    <button
      v-for="(item, index) in contracts"
      :key="index"
      type="button"
      class="contract-card"
      @click="toTrade"
    >
      <div class="contract-card__thumb">
        <img :src="item.image" alt="" />
      </div>
      <div class="contract-card__body">
        <div class="contract-card__name-row">
          <strong>{{ item.name }}</strong>
          <span>{{ item.pair }}</span>
        </div>
        <p>{{ item.duration }}</p>
        <div class="contract-card__tags">
          <em v-for="tag in item.tags" :key="tag">{{ tag }}</em>
        </div>
      </div>
      <span class="contract-card__cta">交易</span>
    </button>
  </div>
</template>

<style scoped lang="scss">
.hot-contracts {
  margin: 16px 16px 8px;

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  &__kicker {
    margin: 0;
    color: #FFC20E;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.2px;
    text-transform: uppercase;
  }

  h3 {
    margin: 4px 0 0;
    color: #003087;
    font-size: 18px;
    font-weight: 700;
  }

  &__more {
    padding: 0;
    color: #003087;
    font-size: 12px;
    font-weight: 600;
    background: none;
    border: none;
    cursor: pointer;
  }
}

.contract-card {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin-bottom: 10px;
  padding: 12px;
  text-align: left;
  background: #fff;
  border: none;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0, 48, 135, 0.05);
  cursor: pointer;

  &:active {
    opacity: 0.9;
  }

  &__thumb {
    flex-shrink: 0;
    width: 56px;
    height: 56px;
    overflow: hidden;
    border-radius: 14px;
    background: #F6F4EE;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__body {
    flex: 1;
    min-width: 0;

    p {
      margin: 4px 0 0;
      color: #8A94A6;
      font-size: 12px;
    }
  }

  &__name-row {
    display: flex;
    align-items: center;
    gap: 6px;

    strong {
      color: #1A1A1A;
      font-size: 15px;
      font-weight: 700;
    }

    span {
      color: #99A8C2;
      font-size: 11px;
    }
  }

  &__tags {
    display: flex;
    gap: 6px;
    margin-top: 8px;

    em {
      padding: 2px 6px;
      color: #003087;
      font-size: 10px;
      font-style: normal;
      background: #EEF3FB;
      border-radius: 999px;
    }
  }

  &__cta {
    flex-shrink: 0;
    padding: 7px 12px;
    color: #003087;
    font-size: 12px;
    font-weight: 700;
    background: #FFC20E;
    border-radius: 999px;
  }
}
</style>
