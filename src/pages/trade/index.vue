<script setup lang="ts">
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import TotalBalance from './TotalBalance.vue'
import randomTradeCount from './randomTradeCount.vue'
import { setStorage } from '~/utils/storage'
import vip2 from '~/assets/images/trade/vip2.png'
import vip3 from '~/assets/images/trade/vip3.png'
import vip4 from '~/assets/images/trade/vip4.png'
import vip5 from '~/assets/images/trade/vip5.png'
import trade_card1 from '~/assets/images/trade/trade_card1.png'
import trade_card2 from '~/assets/images/trade/trade_card2.png'
import trade_card3 from '~/assets/images/trade/trade_card3.png'
import trade_card4 from '~/assets/images/trade/trade_card4.png'

// 各種艙
interface IKeyObject {
  [key: string]: {
    'bg': string
    text: string
    icon: any
    label: string
    color: string
  }
}

const rooms = ref<any[]>([])

async function getTotalRooms() {
  const colorMap: IKeyObject = {
    5: {
      text: '#A4A2C0',
      icon: vip5,
      // bg: 'linear-gradient(to right, #c2d3ed 0%,#dbe5ef 5%,#d2deea 55.5%, #c2d3ed 100%)',
      // bg: '#c2d3ed',
      bg: `url("${trade_card1}")`,
      label: '普通艙',
      color: 'text-[#3B3761]',
    },
    4: {
      text: '#E6A15A',
      icon: vip4,
      // bg: 'linear-gradient(to right, #f8cf65 0%,#fae9a1 5%,#f5d16b 55.5%, #f8cf65 100%)',
      // bg: '#f8cf65',
      bg: `url("${trade_card2}")`,
      label: '貴賓艙',
      color: 'text-[#D49249]',
    },
    3: {
      text: '#49ABF6',
      icon: vip3,
      // bg: 'linear-gradient(to right, #f5c09f 0%,#fae4cc 5%,#f6ccbb 55.5%, #f5c09f 100%)',
      // bg: '#f5c09f',
      bg: `url("${trade_card3}")`,
      label: 'VIP艙',
      color: 'text-[#48ABF6]',
    },
    2: {
      text: '#715AC5',
      icon: vip2,
      // bg: 'linear-gradient(to right, #bbe8fd 0%,#cfeafc 5%,#c5e5fc 55.5%, #bbe8fd 100%)',
      // bg: '#bbe8fd',
      bg: `url("${trade_card4}")`,
      label: '鑽石艙',
      color: 'text-[#705AC6]',
    },
  }
  const {
    code,
    data,
  } = await getRooms()
  if (code === 200) {
    rooms.value = data?.data.reduce((all: any[], item: any) => {
      all.push({
        ...item,
        bg: colorMap[item!.id].bg,
        text: colorMap[item!.id].text,
        icon: colorMap[item!.id].icon,
        color: colorMap[item!.id].color,
      })
      return all
    }, [])
  }
}

// 进入详情页
const router = useRouter()

function toPage(room: any) {
  setStorage('room', room)
  const userStore = useUserStore()
  if (room.min_enter - userStore.balance > 0) {
    showToast(`進入房間最小點數${room.min_enter}`)
    return
  }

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
  <div class="body h-full">
    <div class="w-full">
      <div class="top-box p-[10px]">
        <span
          class="relative display-block w-full pl-[10px] pt-[20px] text-center text-[20px] line-height-[64px] text-[#000]"
        >產品</span>
        <div class="mx-[0px] border-white">
          <TotalBalance />
        </div>
        <div class="absolute right-0 top-16 z-100">
          <img class="w-[180px]" src="../../assets/images/home/top-con.png" alt="" />
        </div>
      </div>
      <div class="w-full">
        <div class="absolute left-0 right-0 top-170px m-auto mt-[20px] w-[94%] w-full rounded-5 bg-white">
          <div class="px-[10px] py-[10px] py-[15px] text-base">
            交易倉選擇
          </div>
          <div class="list mb-[170px] flex-col-center">
            <div
              v-for="room in rooms" :key="room.id"
              class="row position-relative mb-[6px] h-[140px] w-[94%] overflow-hidden card"
              :style="{ background: room.bg } "
              @click="toPage(room)"
            >
              <div class="px-[20px] py-[10px] text-[18px] text-[#000]">
                {{ room.title }}
              </div>
              <div class="ul-box h-[50px] px-[20px]">
                <div class="flex-col-center">
                  <span class="w-full text-left text-[20px] text-base font-bold" :class="room.color"> {{ room.min_bet.toFixed(2) }}</span>
                  <span class="mt-[10px] text-[#000]">單筆認購（¥）</span>
                </div>
                <div class="w-[33%] flex-col-center">
                  <span class="text-base text-[#D28D42]">{{ room.min_enter.toFixed(2) }}</span>
                  <span class="mt-[10px] text-[#000]">入倉貨幣 </span>
                </div>
                <!--                <div class="w-[33%] flex-col-center"> -->
                <!--                  <div class="cang mb-[10px] mt[10px]" :class="room.color"> -->
                <!--                    {{ room.title }} -->
                <!--                  </div> -->
                <!--                </div> -->
              </div>
              <div class="px-[20px] py-[10px]">
                <randomTradeCount :room="room" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.position-relative {
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
}

.body {
    min-height: calc(100vh - 55px);

    .row {
        background-size: 100% 100% !important;
        border-radius: 15px;

        .trade-count {
            border-radius: 5px 0 5px 0;
        }
    }
}

.top-box {
    background-image: url("../../assets/images/user/user-bg.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    //background-image: linear-gradient(to right, #F5C99C 0%, #D38D42 100%);
}

.ul-box {
    display: flex;
    justify-content: space-between;
}

.text-xl {
    font-size: 14px;
    color: #333;
}

.card{
  border-radius: 0!important;
}
</style>
