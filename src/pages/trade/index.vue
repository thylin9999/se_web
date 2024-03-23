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
    color: string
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
      color: 'text-[#333]',
    },
    4: {
      text: '#927950',
      icon: vip4,
      bg: bg4,
      label: '貴賓艙',
      color: 'text-[#CA823A]',
    },
    3: {
      text: '#373580',
      icon: vip3,
      bg: bg3,
      label: 'VIP艙',
      color: 'text-[#0099e6]',
    },
    2: {
      text: '#63367B',
      icon: vip2,
      bg: bg2,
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
      <span class="display-block w-full text-center text-[24px] line-height-[64px] text-assist3">交易</span>
      <div
        class="w-full"
      >
        <div class="top-box mx-[0px] border-white border-solid">
          <TotalBalance />
        </div>
        <div class="title-txt">
          交易倉選擇
        </div>
        <div class="mt-[20px] w-full">
          <div class="list flex-col-center">
            <div
              v-for="room in rooms" :key="room.id"
              class="row position-relative mb-[6px] h-[110px] w-[92%] overflow-hidden"
              :style="{ backgroundImage: `url(${room.bg})` } "
              @click="toPage(room)"
            >
              <span
                class="absolute right-[15px] top-[10px] h-[45px] w-[45px] bg-cover"
              ></span>
              <div class="ul-box mt-[15px] px-[10px]">
                <div class="mt-[10px] w-[33%] flex-col-center">
                  <span class="text-base text-[#fff]"> {{ room.min_bet.toFixed(2) }}</span>
                  <span class="mt-[10px] text-[#fff] text-primary">單筆認購（¥）</span>
                </div>
                <div class="mt-[20px] w-[33%] flex-col-center">
                  <span class="text-base text-[#fff]">{{ room.min_enter.toFixed(2) }}</span>
                  <span class="mt-[10px] text-[#fff] text-primary">入倉貨幣 </span>
                </div>
                <div class="w-[33%] flex-col-center">
                  <div class="cang mb-[10px] mt[10px]" :class="room.color">
                    {{ room.title }}
                  </div>
                  <randomTradeCount :room="room" />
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

.cang {
  font-size: 16px;
  //color: #333333;
  letter-spacing: 0;
  text-align: center;
  line-height: 16px;
  font-weight: 600;
}

.title-txt {
  padding-top: 20px;
  text-indent: 15px;
  font-size: 22px;
  color: #222222;
  letter-spacing: 0.46px;
  line-height: 22px;
  font-weight: 600;
}

.text-assist3, .top-box {
  width: 100%;
  background-image: linear-gradient(to right, #E8DABF 0%, #FDFCFA 50%, #E8DABF 100%);
}

.ul-box {
  display: flex;
  justify-content: space-between;
}

.text-xl {
  font-size: 14px;
  color: #333;
}
</style>
