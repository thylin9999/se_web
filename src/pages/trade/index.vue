<script setup lang="ts">
import { useRouter } from 'vue-router'
import { showFailToast } from 'vant'
import TotalBalance from './TotalBalance2.vue'
import randomTradeCount from './randomTradeCount.vue'
import { setStorage } from '~/utils/storage'

interface RoomMeta {
  contractName: string
  pair: string
  duration: string
  icon: string
}

interface RoomItem {
  id: number
  title: string
  min_bet: number
  min_enter: number
  scope_big: number
  scope_max: number
  contractName: string
  pair: string
  duration: string
  icon: string
}

const roomMetaMap: Record<number, RoomMeta> = {
  5: {
    contractName: '普通期貨',
    pair: '極速合約',
    duration: '3分鐘期權',
    icon: 'i-carbon:chart-line-data',
  },
  4: {
    contractName: '國際黃金',
    pair: 'XAU/USD',
    duration: '3分鐘期權',
    icon: 'i-carbon:chart-candlestick',
  },
  3: {
    contractName: '原油期貨',
    pair: 'USOIL',
    duration: '3分鐘交割',
    icon: 'i-carbon:oil-field',
  },
  2: {
    contractName: '歐元/美元',
    pair: 'EUR/USD',
    duration: '極速指數',
    icon: 'i-carbon:currency',
  },
}

const rooms = ref<RoomItem[]>([])
const router = useRouter()
const user = useUserStore()

async function getTotalRooms() {
  const { code, data } = await getRooms()
  if (code === 200) {
    rooms.value = (data?.data || [])
      .map((item: any) => {
        const meta = roomMetaMap[item.id] || roomMetaMap[5]
        return {
          ...item,
          ...meta,
        }
      })
      .sort((a: RoomItem, b: RoomItem) => b.id - a.id)
  }
}

function toPage(room: RoomItem) {
  const balance = Number(user.balance) || 0
  if (balance < Number(room.min_enter)) {
    showFailToast(
      `可用餘額不足，進入${room.title}需至少 ¥${formatAmount(room.min_enter, 2)}`,
    )
    return
  }
  setStorage('room', room)
  router.push({
    path: '/trade/roomDetail',
    query: {
      id: room.id,
      label: room.title,
    },
  })
}

onMounted(() => {
  getTotalRooms()
})
</script>

<template>
  <div class="sp-trade">
    <TotalBalance
      tab-mode
      title="交易"
      balance-label="資產總額"
      sub-label="今日獲利"
      mode-label="極速期貨"
    />

    <div class="sp-trade__sheet">
      <div class="sp-trade__section-head">
        <p class="sp-trade__kicker">
          倉位
        </p>
        <h2 class="sp-trade__title">
          選擇交易廳
        </h2>
      </div>

      <button
        v-for="(room, index) in rooms"
        :key="room.id"
        type="button"
        class="sp-trade__row"
        @click="toPage(room)"
      >
        <span class="sp-trade__no">{{ String(index + 1).padStart(2, '0') }}</span>
        <span class="sp-trade__icon" :class="room.icon"></span>
        <span class="sp-trade__main">
          <span class="sp-trade__name-line">
            <strong>{{ room.title }}</strong>
            <em>{{ room.pair }}</em>
          </span>
          <span class="sp-trade__tags">
            <i>{{ room.contractName }}</i>
            <i>{{ room.duration }}</i>
          </span>
          <span class="sp-trade__nums">
            單筆 ¥{{ room.min_bet.toFixed(2) }}
            <span>·</span>
            入倉 ¥{{ formatAmount(room.min_enter, 2) }}
          </span>
        </span>
        <span class="sp-trade__aside">
          <randomTradeCount :room="room" />
          <i class="sp-trade__chev">›</i>
        </span>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.sp-trade {
  width: 100%;
  max-width: 100%;
  min-height: 100%;
  overflow-x: hidden;
  padding-bottom: 16px;
  background: #F3F4F6;

  &__sheet {
    position: relative;
    width: 100%;
    margin-top: -6px;
    overflow: hidden;
    background: #fff;
    border-top: 4px solid #1C1C1C;
  }

  &__section-head {
    padding: 16px 16px 8px;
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

  &__row {
    display: grid;
    grid-template-columns: auto auto 1fr auto;
    gap: 10px;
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

  &__no {
    min-width: 22px;
    color: #D0121A;
    font-size: 11px;
    font-weight: 700;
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

  &__name-line {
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

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 4px;

    i {
      font-size: 11px;
      font-style: normal;
      color: #8A8F98;
    }
  }

  &__nums {
    display: block;
    margin-top: 4px;
    font-size: 12px;
    color: #666;

    span {
      margin: 0 4px;
      color: #ccc;
    }
  }

  &__aside {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }

  &__chev {
    color: #D0121A;
    font-size: 22px;
    font-style: normal;
    line-height: 1;
  }
}
</style>
