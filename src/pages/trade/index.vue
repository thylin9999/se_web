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
    img: any
  }
}

const rooms = ref<any[]>([])

async function getTotalRooms() {
  const colorMap: IKeyObject = {
    5: {
      text: '#000',
      icon: vip5,
      img: trade_card1,
      bg: 'linear-gradient(to right, #F0F2FF 0%,#F0F2FF 5%,#F0F2FF 55.5%, #F0F2FF 100%)',
      // bg: '#c2d3ed',
      // bg: `url("${trade_card1}")`,
      label: '普通艙',
      color: 'text-[#333]',
    },
    4: {
      text: '#000',
      icon: vip4,
      img: trade_card2,
      bg: 'linear-gradient(to right, #FFF4E5 0%,#FFF4E5 5%,#FFF4E5 55.5%, #FFF4E5 100%)',
      // bg: '#f8cf65',
      // bg: `url("${trade_card2}")`,
      label: '貴賓艙',
      color: 'text-[#CA823A]',
    },
    3: {
      text: '#000',
      icon: vip3,
      img: trade_card3,
      bg: 'linear-gradient(to right, #E5F7FF 0%,#E5F7FF 5%,#E5F7FF 55.5%, #E5F7FF 100%)',
      // bg: '#f5c09f',
      // bg: `url("${trade_card3}")`,
      label: 'VIP艙',
      color: 'text-[#0099e6]',
    },
    2: {
      text: '#000',
      icon: vip2,
      img: trade_card4,
      bg: 'linear-gradient(to right, #E5FFF2 0%,#E5FFF2 5%,#E5FFF2 55.5%, #E5FFF2 100%)',
      // bg: '#bbe8fd',
      // bg: `url("${trade_card4}")`,
      label: '鑽石艙',
      color: 'text-[#ca4e3a]',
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
        img: colorMap[item!.id].img,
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
      <!--      <div class="top-box p-[10px]"> -->
      <!--        <span class="relative display-block w-full py-[20px] pl-[10px] text-[24px] line-height-[64px] text-[#000]">產品</span> -->
      <!--        <div class="mx-[0px] border-white"> -->
      <!--          <TotalBalance  /> -->
      <!--        </div> -->
      <!--      </div> -->
      <van-nav-bar
        title="交易中心"
        left-arrow
        fixed
        @click-left="goBack"
      />
      <div class="main-bg relative mt-[40px] h-[110px]">
        <div class="nums absolute top-[30px] mx-[15px] w-[92%] rounded-2">
          <TotalBalance :noimg="true" />
        </div>
      </div>
      <div class="w-full">
        <div class="left-0 right-0 top-110px m-auto mt-[20px] w-[90%] w-full rounded-5">
          <div class="px-[10px] py-[10px] py-[15px] text-base">
            交易倉選擇
          </div>
          <div class="list flex-col-center">
            <div
              v-for="room in rooms" :key="room.id"
              class="row position-relative mb-[6px] h-[130px] w-[92%] overflow-hidden"
              :style="{ background: room.bg } "
              @click="toPage(room)"
            >
              <div class="flex items-center justify-between px-[20px] py-[20px] text-[#000]">
                <img class="w-[30px]" :src="room.img" alt="" /> {{ room.title }}
                <div class="px-[0px] py-[0px]">
                  <randomTradeCount :room="room" />
                </div>
              </div>
              <div class="ul-box px-[20px]">
                <div class="flex-col-center">
                  <span class="text-[#4B5563]">單筆認購（¥）</span>
                  <span class="mt-[10px] w-full text-left text-base" :style="{ color: room.text }"> {{ room.min_bet.toFixed(2) }}</span>
                </div>
                <div class="w-[33%] flex-col-center">
                  <span class="text-[#4B5563]">入倉貨幣 </span>
                  <span class="mt-[10px] text-base" :style="{ color: room.text }">{{ room.min_enter.toFixed(2) }}</span>
                </div>
                <!--                <div class="w-[33%] flex-col-center"> -->
                <!--                  <div class="cang mb-[10px] mt[10px]" :class="room.color"> -->
                <!--                    {{ room.title }} -->
                <!--                  </div> -->
                <!--                </div> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.nums {
  background: url("../../assets/images/home/top_bg.png") no-repeat;
  background-size: 100% auto;
}
.position-relative {
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
}

.body {
    min-height: calc(100vh + 120px);

    .row {
        background-size: 100% 100% !important;
        border-radius: 15px;

        .trade-count {
            border-radius: 5px 0 5px 0;
        }
    }
}

.top-box {
    //background-image: url("../../assets/images/trade/trade-bg.png");
    //background-repeat: no-repeat;
    //background-image: linear-gradient(to right, #ff796b 0%, #ff5040 100%);
}

.body{
  //background-image: url("../../assets/images/trade/trade-bg.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.ul-box {
    display: flex;
    justify-content: space-evenly;
}

.text-xl {
    font-size: 14px;
    color: #333;
}
</style>
