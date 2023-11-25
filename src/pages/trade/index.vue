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
import bg5 from '~/assets/images/trade/bg5.png'
import bg4 from '~/assets/images/trade/bg4.png'
import bg3 from '~/assets/images/trade/bg3.png'
import bg2 from '~/assets/images/trade/bg2.png'

// 各種艙
interface IKeyObject {
  [key: string]: {
    'bg': string
    text: string
    icon: any
    label: string
  }
}

const rooms = ref<any[]>([])
async function getTotalRooms() {
  const colorMap: IKeyObject = {
    5: {
      text: '#323232',
      icon: vip5,
      bg: bg5,
      label: '普通艙',
    },
    4: {
      text: '#927950',
      icon: vip4,
      bg: bg4,
      label: '貴賓艙',
    },
    3: {
      text: '#373580',
      icon: vip3,
      bg: bg3,
      label: 'VIP艙',
    },
    2: {
      text: '#63367B',
      icon: vip2,
      bg: bg2,
      label: '鑽石艙',
    },
  }
  const { code, data } = await getRooms()
  if (code === 200) {
    rooms.value = data?.data.reduce((all: any[], item: any) => {
      all.push({
        ...item,
        bg: colorMap[item!.id].bg,
        text: colorMap[item!.id].text,
        icon: colorMap[item!.id].icon,
      })
      return all
    }, [])
    console.log(rooms.value, 'res')
  }
}
// 进入详情页
const router = useRouter()
function toPage(room: any) {
  setStorage('room', room)
  const userStore = useUserStore()
  console.log(userStore.balance, 'asdf')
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
      <span class="display-block w-full text-center text-[24px] line-height-[54px] text-assist3">交易</span>
      <div
        class="w-full"
      >
        <div class="mx-[15px] border-1 border-white rounded-[10px] border-solid">
          <TotalBalance />
        </div>
        <div class="mt-[50px] w-full">
          <div class="list flex-col-center">
            <div
              v-for="room in rooms" :key="room.id"
              class="row position-relative mb-[10px] h-[167px] w-[301px] overflow-hidden bg-white"
            >
              <span
                class="absolute left-[110px] top-0 h-[20px] w-[80px] bg-cover text-center text-[14px] font-medium line-height-[20px] text-white"
                :style="{ backgroundImage: `url(${room.icon})`, backgroundPosition: 'center' }"
              >{{ room.title }}</span>
              <div class="mt-[30px] flex-center">
                <randomTradeCount :room="room" />
              </div>
              <span
                class="absolute right-[15px] top-[10px] h-[45px] w-[45px] bg-cover"
                :style="{ backgroundImage: `url(${room.bg})`, backgroundPosition: 'center' }"
              ></span>
              <div class="mt-[15px] flex-between-center px-[40px]">
                <div class="flex-col-center">
                  <span class="text-base">單筆認購</span>
                  <span class="mt-[10px] text-xl font-semibold text-primary">{{ room.min_bet.toFixed(2) }}</span>
                </div>
                <div class="flex-col-center">
                  <span class="text-base">入倉貨幣</span>
                  <span class="mt-[10px] text-xl font-semibold text-primary">{{ room.min_enter.toFixed(2) }}</span>
                </div>
              </div>
              <div class="mx-[15px] mt-[15px]">
                <van-button size="small" round block type="primary" @click="toPage(room)">
                  立即买入
                </van-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.body {
  min-height: calc(100vh - 55px);
  background-image: linear-gradient(180deg, #FFF5F5 0%, #FECCCC 100%);

  .row {
    box-shadow: 0px 2px 10px 0px #B1B1B13F;
    border-radius: 10px;
    background-image: linear-gradient(180deg, rgba(255,255,255,0.50) 0%, #FFFFFF 99%);
    .trade-count {
      border-radius: 5px 0 5px 0;
    }
  }
}
</style>
