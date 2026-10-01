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
  icon: string
  accent: string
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
  icon: string
  accent: string
}

const { t } = useI18n()

const roomMetaMap = computed<Record<number, RoomMeta>>(() => ({
  5: {
    contractName: t('trade.room5.contract'),
    pair: t('trade.room5.pair'),
    duration: t('trade.room5.duration'),
    thumb: futuresImg,
    icon: 'i-carbon:chart-line-data',
    accent: '#FF6600',
  },
  4: {
    contractName: t('trade.room4.contract'),
    pair: t('trade.room4.pair'),
    duration: t('trade.room4.duration'),
    thumb: goldImg,
    icon: 'i-carbon:chart-candlestick',
    accent: '#FF6600',
  },
  3: {
    contractName: t('trade.room3.contract'),
    pair: t('trade.room3.pair'),
    duration: t('trade.room3.duration'),
    thumb: oilImg,
    icon: 'i-carbon:oil-field',
    accent: '#FF6600',
  },
  2: {
    contractName: t('trade.room2.contract'),
    pair: t('trade.room2.pair'),
    duration: t('trade.room2.duration'),
    thumb: forexImg,
    icon: 'i-carbon:currency',
    accent: '#FF6600',
  },
}))

const rooms = ref<RoomItem[]>([])
const router = useRouter()
const user = useUserStore()

async function getTotalRooms() {
  const { code, data } = await getRooms()
  if (code === 200) {
    rooms.value = (data?.data || [])
      .map((item: any) => {
        const meta = roomMetaMap.value[item.id] || roomMetaMap.value[5]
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
      t('common.balanceInsufficient', {
        name: room.title,
        amount: formatAmount(room.min_enter, 2),
      }),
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
    <div class="trade-page__header">
      <TotalBalance
        :if-flag="true"
        :title="t('trade.title')"
        :noimg="false"
        :balance-label="t('trade.totalAssets')"
      />
    </div>

    <div class="trade-page__body">
      <h2 class="trade-page__section-title">
        {{ t('trade.roomSelect') }}
      </h2>

      <div class="room-list">
        <div
          v-for="room in rooms"
          :key="room.id"
          class="room-card"
          @click="toPage(room)"
        >
          <div class="room-card__head">
            <div class="room-card__brand">
              <div class="room-card__icon">
                <img :src="room.thumb" alt="" />
              </div>
              <div class="room-card__titles">
                <p class="room-card__name">
                  {{ room.title }}
                </p>
                <div class="room-card__tags">
                  <span class="room-card__contract">{{ room.contractName }}</span>
                  <span class="room-card__pair">{{ room.pair }}</span>
                  <span class="room-card__duration">{{ room.duration }}</span>
                </div>
              </div>
            </div>
            <div class="room-card__meta">
              <randomTradeCount :room="room" />
              <div i-carbon:chevron-right class="room-card__arrow"></div>
            </div>
          </div>

          <div class="room-card__stats">
            <div class="room-card__stat">
              <span class="room-card__stat-label">{{ t('trade.singleBet') }}</span>
              <span class="room-card__stat-value">¥ {{ room.min_bet.toFixed(2) }}</span>
            </div>
            <div class="room-card__stat">
              <span class="room-card__stat-label">{{ t('trade.enterAmount') }}</span>
              <span class="room-card__stat-value room-card__stat-value--primary">¥ {{ formatAmount(room.min_enter, 2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.trade-page {
  min-height: 100%;
  padding-bottom: 20px;
  background: #f5f6f8;

  &__header {
    padding-bottom: 4px;
    background: linear-gradient(180deg, #fff7f0 0%, #f5f6f8 100%);
  }

  &__body {
    padding: 0 15px;
  }

  &__section-title {
    margin: 4px 0 12px 4px;
    font-size: 16px;
    font-weight: 700;
    color: #222;
  }
}

.room-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.room-card {
  padding: 14px;
  background: linear-gradient(180deg, #fffdfb 0%, #fff8f2 100%);
  border: 1px solid rgba(255, 102, 0, 0.08);
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(255, 102, 0, 0.06);
  cursor: pointer;

  &:active {
    opacity: 0.92;
  }

  &__head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
  }

  &__brand {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    min-width: 0;
  }

  &__icon {
    flex-shrink: 0;
    width: 52px;
    height: 52px;
    overflow: hidden;
    border-radius: 12px;
    background: #faf7f2;
    border: 1px solid rgba(255, 102, 0, 0.1);
    box-shadow: 0 2px 8px rgba(255, 102, 0, 0.08);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__titles {
    min-width: 0;
  }

  &__name {
    font-size: 16px;
    font-weight: 700;
    line-height: 1.2;
    color: #222;
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 6px;
  }

  &__contract {
    padding: 1px 6px;
    font-size: 10px;
    font-weight: 600;
    color: #ff6600;
    background: #fff3e8;
    border-radius: 4px;
  }

  &__pair,
  &__duration {
    padding: 1px 6px;
    font-size: 10px;
    color: #999;
    background: #f5f5f5;
    border-radius: 4px;
  }

  &__meta {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 2px;
    padding-top: 2px;
  }

  &__arrow {
    font-size: 16px;
    color: #ccc;
  }

  &__stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 12px;
    padding: 12px 14px;
    background: #fff;
    border-radius: 10px;
  }

  &__stat-label {
    display: block;
    font-size: 12px;
    color: #999;
  }

  &__stat-value {
    display: block;
    margin-top: 6px;
    font-size: 16px;
    font-weight: 600;
    color: #333;

    &--primary {
      color: #ff6600;
    }
  }
}
</style>
