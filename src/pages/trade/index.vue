<script setup lang="ts">
import { useRouter } from 'vue-router'
import { showFailToast } from 'vant'
import TotalBalance from './TotalBalance2.vue'
import randomTradeCount from './randomTradeCount.vue'
import { setStorage } from '~/utils/storage'
import goldImg from '~/assets/images/home/contracts/gold.jpg'
import oilImg from '~/assets/images/home/contracts/oil.jpg'
import forexImg from '~/assets/images/home/contracts/forex.jpg'
import futuresImg from '~/assets/images/home/contracts/futures.jpg'

interface RoomMeta {
  contractName: string
  pair: string
  duration: string
  thumb?: string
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
  thumb?: string
}

const roomMetaMap: Record<number, RoomMeta> = {
  5: {
    contractName: '普通期貨',
    pair: '極速合約',
    duration: '3分鐘期權',
    thumb: futuresImg,
  },
  4: {
    contractName: '國際黃金',
    pair: 'XAU/USD',
    duration: '3分鐘期權',
    thumb: goldImg,
  },
  3: {
    contractName: '原油期貨',
    pair: 'USOIL',
    duration: '3分鐘交割',
    thumb: oilImg,
  },
  2: {
    contractName: '歐元/美元',
    pair: 'EUR/USD',
    duration: '極速指數',
    thumb: forexImg,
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
  <div class="trade-page">
    <div class="trade-hero">
      <TotalBalance
        :if-flag="true"
        light-nav
        title="即時交易"
        :noimg="false"
        balance-label="資產總額"
        mode-label="7×24 T+0"
      />
    </div>

    <div class="trade-sheet">
      <div class="trade-sheet__head">
        <div class="trade-sheet__title">
          <p>Markets</p>
          <h2>選擇市場</h2>
        </div>
        <span>金屬 · 外匯 · 期貨</span>
      </div>

      <div class="room-list">
        <button
          v-for="room in rooms"
          :key="room.id"
          type="button"
          class="room-card"
          @click="toPage(room)"
        >
          <div class="room-card__thumb">
            <img :src="room.thumb" alt="" />
          </div>
          <div class="room-card__body">
            <div class="room-card__name-row">
              <strong>{{ room.title }}</strong>
              <span>{{ room.pair }}</span>
            </div>
            <p>{{ room.contractName }} · {{ room.duration }}</p>
            <div class="room-card__stats">
              <em>最低認購 ¥{{ room.min_bet.toFixed(2) }}</em>
              <em>入場 ¥{{ formatAmount(room.min_enter, 2) }}</em>
            </div>
          </div>
          <div class="room-card__side">
            <randomTradeCount :room="room" />
            <span class="room-card__cta">進入</span>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.trade-page {
  min-height: 100%;
  padding-bottom: 20px;
  background: #F6F4EE;
}

.trade-hero {
  padding: 0 0 28px;
  background:
    radial-gradient(circle at 88% -10%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(165deg, #003087 0%, #0047AB 52%, #00256A 100%);
}

.trade-sheet {
  position: relative;
  z-index: 1;
  margin-top: -20px;
  padding: 16px 16px 8px;
  background: #F6F4EE;
  border-radius: 22px 22px 0 0;

  &__head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
    margin: 0 2px 14px;
    padding-left: 10px;
    border-left: 3px solid #FFC20E;
  }

  &__title {
    min-width: 0;

    p {
      margin: 0;
      color: #C9A227;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.4px;
      text-transform: uppercase;
    }

    h2 {
      margin: 2px 0 0;
      color: #003087;
      font-size: 18px;
      font-weight: 700;
      line-height: 1.25;
    }
  }

  &__head > span {
    flex-shrink: 0;
    padding-bottom: 2px;
    color: #8A94A6;
    font-size: 11px;
    letter-spacing: 0.2px;
  }
}

.room-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.room-card {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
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
    flex-wrap: wrap;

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

  &__stats {
    display: flex;
    flex-wrap: wrap;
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

  &__side {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
  }

  &__cta {
    padding: 7px 12px;
    color: #003087;
    font-size: 12px;
    font-weight: 700;
    background: #FFC20E;
    border-radius: 999px;
  }
}
</style>
