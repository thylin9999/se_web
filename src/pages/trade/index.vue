<script setup lang="ts">
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import TotalBalance from './TotalBalance.vue'
import randomTradeCount from './randomTradeCount.vue'
import { setStorage } from '~/utils/storage'
import headerBg from '~/assets/images/trade/header_bg.png'
import icon1 from '~/assets/images/trade/icon1.png'
import icon2 from '~/assets/images/trade/icon2.png'
import icon3 from '~/assets/images/trade/icon3.png'
import icon4 from '~/assets/images/trade/icon4.png'

// 各種艙
interface IKeyObject {
  [key: string]: {
    // 'bg': string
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
      icon: icon1,
      // bg: bg5,
      label: '普通艙',
      color: 'text-[#333]',
    },
    4: {
      text: '#927950',
      icon: icon2,
      // bg: bg4,
      label: '貴賓艙',
      color: 'text-[#CA823A]',
    },
    3: {
      text: '#373580',
      icon: icon3,
      // bg: bg3,
      label: 'VIP艙',
      color: 'text-[#0099e6]',
    },
    2: {
      text: '#63367B',
      icon: icon4,
      // bg: bg2,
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
        // bg: colorMap[item!.id].bg,
        text: colorMap[item!.id].text,
        icon: colorMap[item!.id].icon,
        color: colorMap[item!.id].color,
        label: colorMap[item!.id].label,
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
      <div
        class="h-[240px] bg-cover bg-no-repeat"
        :style="{
          backgroundImage: `url(${headerBg})`,
        }"
      >
        <span class="display-block w-full text-center text-[24px] line-height-[64px] text-white">交易</span>
        <TotalBalance />
        <div class="mask-filter mt-[20px] h-[88px]"></div>
      </div>

      <div
        class="w-full"
      >
        <div class="mt-[-44px] w-full">
          <div class="list flex-col-center">
            <div
              v-for="(room, index) in rooms" :key="room.id"
              class="row position-relative mb-[6px] w-[92%] flex-center overflow-hidden"
              @click="toPage(room)"
            >
              <div
                class="left box-border w-[261px] flex-center b-rd-[10px] py-[12px]"
                :class="[
                  `item-${index}`,
                ]"
              >
                <div class="name ml-[20px] flex-col-center">
                  <img class="h-[40px] w-[40px]" :src="room.icon" alt="" />
                  <span class="mt-[5px] text-md font-600 text-assist1">{{ room.label }}</span>
                  <div class="mt-[10px] flex-col-center text-sm">
                    <randomTradeCount :room="room" />
                  </div>
                </div>
                <div class="divider ml-[29px] h-[90px] w-[1px] bg-[#fff]"></div>
                <div class="w-[163px] flex-col-center">
                  <div class="flex-col-center">
                    <span class="text-md font-500 text-assist1"> {{ room.min_bet.toFixed(2) }}</span>
                    <span class="mt-[10px] text-base text-assist1">單筆認購(¥)</span>
                  </div>
                  <div class="mt-[20px] flex-col-center">
                    <span class="text-base text-assist1">{{ room.min_enter.toFixed(2) }}</span>
                    <span class="mt-[10px] text-assist1 text-primary">入倉貨幣(¥)</span>
                  </div>
                </div>
              </div>
              <div
                class="right h-[104px] w-[84px] flex-col-center"
                :class="[`btn${index}`]"
              >
                <span class="b-rd-[12px] px-[8px] py-[6px] text-sm text-white">查看詳情</span>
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

.text-assist3, .top-box {
  width: 100%;
  // background-image: linear-gradient(to right, #E8DABF 0%, #FDFCFA 50%, #E8DABF 100%);
}

.ul-box {
  display: flex;
  justify-content: space-between;
}

.text-xl {
  font-size: 14px;
  color: #333;
}

.mask-filter {
  background-image: linear-gradient(180deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.00) 100%);
  border-radius: 10px 10px 0 0;
  filter: blur(2px);
}
.item-0 {
  background-image: linear-gradient(179deg, #FFFFFF 0%, #CCCCCC 100%);
  box-shadow: 0 2px 0 0 #B3B3B3;
}
.btn0 {
  background-image: linear-gradient(269deg, #C1C1C1 0%, #EAEAEA 100%);
  box-shadow: inset 0 -1px 0 0 #CDCDCD, inset -1px 1px 0 0 #CDCDCD;
  border-radius: 0 10px 10px 0;
  span {
    background-image: linear-gradient(0deg, #FFFFFF 0%, #999999 51%, #FFFFFF 100%);
    border: 1px solid rgba(255,255,255,0.40);
  }
}
.item-1 {
  background-image: linear-gradient(179deg, #FFFFFF 0%, #CC9C3D 100%);
  box-shadow: 0 2px 0 0 #99701F;
}
.btn1 {
  background-image: linear-gradient(90deg, #FFFFFF 0%, #CCA352 100%);
  box-shadow: inset 0 -1px 0 0 #CD9E41, inset -1px 1px 0 0 #CD9E41;
  border-radius: 0 10px 10px 0;
  span {
    background-image: linear-gradient(0deg, #FFFFFF 0%, #CC9C3D 51%, #FFFFFF 100%);
    border: 1px solid rgba(255,255,255,0.40);
  }
}
.item-2 {
  background-image: linear-gradient(179deg, #FFFFFF 0%, #3D85CC 100%);
  box-shadow: 0 2px 0 0 #1F5C99;
}
.btn2 {
  background-image: linear-gradient(90deg, #FFFFFF 0%, #3D85CC 100%);
  box-shadow: inset 0 -1px 0 0 #4187CD, inset -1px 1px 0 0 #4187CD;
  border-radius: 0 10px 10px 0;
  span {
    background-image: linear-gradient(0deg, #FFFFFF 0%, #3D85CC 51%, #FFFFFF 100%);
    border: 1px solid rgba(255,255,255,0.40);
  }
}
.item-3 {
  background-image: linear-gradient(179deg, #FFFFFF 0%, #CC6D3D 100%);
  box-shadow: 0 2px 0 0 #99471F;
}
.btn3 {
  background-image: linear-gradient(90deg, #FFFFFF 0%, #CC6D3D 100%);
  box-shadow: inset 0 -1px 0 0 #CD7041, inset -1px 1px 0 0 #CD7041;
  border-radius: 0 10px 10px 0;
  span {
    background-image: linear-gradient(0deg, #FFFFFF 0%, #CC6D3D 51%, #FFFFFF 100%);
    border: 1px solid rgba(255,255,255,0.40);
  }
}

.text-assist1{
  min-width: 80px;
  text-align: center;
}
</style>
