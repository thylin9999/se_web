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
      text: '#ff0000',
      icon: vip5,
      img: trade_card1,
      bg: 'linear-gradient( 180deg, #FFE9F4 0%, #FFFFFF 20%)',
      // bg: '#c2d3ed',
      // bg: `url("${trade_card1}")`,
      label: '普通艙',
      color: 'text-[#333]',
    },
    4: {
      text: '#ff0000',
      icon: vip4,
      img: trade_card2,
      bg: 'linear-gradient( 180deg, #FFEFE4 0%, #FFFFFF 20%)',
      // bg: '#f8cf65',
      // bg: `url("${trade_card2}")`,
      label: '貴賓艙',
      color: 'text-[#CA823A]',
    },
    3: {
      text: '#ff0000',
      icon: vip3,
      img: trade_card3,
      bg: 'linear-gradient( 180deg, #E4F3FF 0%, #FFFFFF 20%)',
      // bg: '#f5c09f',
      // bg: `url("${trade_card3}")`,
      label: 'VIP艙',
      color: 'text-[#0099e6]',
    },
    2: {
      text: '#ff0000',
      icon: vip2,
      img: trade_card4,
      bg: 'linear-gradient( 180deg, #F0EDFF 0%, #FFFFFF 20%)',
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
// const bg = ref('background: linear-gradient(to bottom, #FFF4DD 0%, #FFFFFF 30%, #FFFFFF 100%)')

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
  <div class="test h-full">
    <div class="w-full">
      <!--      <div class="top-box p-[10px]"> -->
      <!--        <span class="relative display-block w-full py-[20px] pl-[10px] text-[24px] line-height-[64px] text-[#000]">產品</span> -->
      <!--        <div class="mx-[0px] border-white"> -->
      <!--          <TotalBalance  /> -->
      <!--        </div> -->
      <!--      </div> -->
      <van-nav-bar title="交易" />
      <div class="main-bg relative mt-[10px]">
        <TotalBalance :noimg="false" />
      </div>
      <div class="mt-[10px] pl-[20px] text-[16px] font-bold">
        交易倉選擇
      </div>
      <div class="w-full">
        <div class="left-0 right-0 m-auto mt-[20px] w-[90%] w-full rounded-5">
          <!--          <div class="px-[10px] py-[10px] py-[15px] text-base"> -->
          <!--            交易倉選擇 -->
          <!--          </div> -->
          <div class="list flex-col-center">
            <div
              v-for="room in rooms" :key="room.id"
              class="row position-relative mb-[6px] h-[140px] w-[92%] overflow-hidden rounded-2"
              :style="{ background: room.bg } "
              style="box-shadow: 0px 4px 4px 0px rgba(81,0,39,0.16);"
              @click="toPage(room)"
            >
              <div class="flex items-center justify-start px-[20px] py-[10px] text-[#000]">
                <div class="mr-[10px] flex items-center">
                  <img class="mx-[4px] w-[30px]" :src="room.img" alt="" /> {{ room.title }}
                </div>
                <div class="px-[0px] py-[0px]">
                  <randomTradeCount :room="room" />
                </div>
              </div>
              <div class="ul-box mx-[20px] rounded-2 bg-[#fff] py-[20px]">
                <div class="flex-col-center">
                  <span class="text-[#7D8C9D]">單筆認購(¥)</span>
                  <span class="mt-[10px] w-full text-left text-[16px]"> {{ room.min_bet.toFixed(2) }}</span>
                </div>
                <div class="w-[33%] flex-col-center">
                  <span class="text-[#7D8C9D]">入倉貨幣 </span>
                  <span class="mt-[10px] text-[16px] text-[#000]">{{ room.min_enter.toFixed(2) }}</span>
                </div>
                <div class="w-[33%] flex-col-center">
                  <div class="cang mb-[10px] mt[10px] rounded-5 bg-[#A0225E] px-[10px] py-[10px] text-[#fff]">
                    立即買入
                  </div>
                </div>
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
.ul-box {
    display: flex;
    justify-content: space-evenly;
}

.text-xl {
    font-size: 14px;
    color: #333;
}
.van-nav-bar{
  //background: #FFF4DD;
  border: none;
}
</style>
