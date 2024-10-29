<script setup lang="ts">
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import TotalBalance from './TotalBalance.vue'
import randomTradeCount from './randomTradeCount.vue'
import { setStorage } from '~/utils/storage'
// import icon1 from '~/assets/images/trade/icon1.png'
// import icon2 from '~/assets/images/trade/icon2.png'
// import icon3 from '~/assets/images/trade/icon3.png'
// import icon4 from '~/assets/images/trade/icon4.png'
import bg1 from '~/assets/images/icons/bg1.png'
import bg2 from '~/assets/images/icons/bg2.png'
import bg3 from '~/assets/images/icons/bg3.png'
import bg4 from '~/assets/images/icons/bg4.png'

// import headerBg from '~/assets/images/trade/header_bg.png'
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
      icon: bg1,
      // bg: bg5,
      label: '普通艙',
      color: 'text-[#333]',
    },
    4: {
      text: '#927950',
      icon: bg2,
      // bg: bg4,
      label: '貴賓艙',
      color: 'text-[#CA823A]',
    },
    3: {
      text: '#373580',
      icon: bg3,
      // bg: bg3,
      label: 'VIP艙',
      color: 'text-[#0099e6]',
    },
    2: {
      text: '#63367B',
      icon: bg4,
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
  <div class="body h-full bg-[#FFFAFA]">
    <div class="w-full">
      <div
        class="h-[200px]"
      >
        <span class="display-block w-full text-center text-[24px] line-height-[64px]">交易</span>
        <TotalBalance />
      </div>
      <div class="w-full flex flex-col">
        <div class="pl-[20px]">仓位选择</div>
        <div class="w-full">
          <div class="list flex-col-center">
            <!--card-->
            <div
              v-for="(room, index) in rooms" :key="room.id"
              class="mb-[6px] w-[96%] mt-[10px] flex-col flex-center overflow-hidden"
              @click="toPage(room)"
            >
              <div class="left box-border w-[100%] flex-center b-rd-[10px] flex-col">
                <div :style="{backgroundImage: `url( ${room.icon})` }" class="name flex w-[100%] justify-around items-center text-[#fff]" :class="[`item-${index}`,]">
<!--                  <img class="h-[40px] w-[40px]" :src="room.icon" alt="" />-->
                  <span class="mt-[5px] text-md font-600">{{ room.label }}</span>
                  <div class="mt-[10px] p-[10px] flex-col-center text-sm">
                    <randomTradeCount :room="room" />
                  </div>
                </div>
<!--                <div class="divider ml-[29px] h-[90px] w-[1px] bg-[#fff]"></div>-->
                <div class="w-[100%] flex  w-[100%] justify-around justify-between bg-white">
                  <div class="flex-col-center">
                    <span class="text-md font-500 text-assist1"> {{ room.min_bet.toFixed(2) }}</span>
                    <span class="mt-[10px] text-base text-assist1">單筆認購(¥)</span>
                  </div>
                  <div class="flex-col-center m-[10px]">
                    <span class="text-base text-assist1">{{ room.min_enter.toFixed(2) }}</span>
                    <span class="mt-[10px] text-[#333] text-assist1">入倉貨幣(¥)</span>
                  </div>
                </div>
              </div>
<!--              <div-->
<!--                class="right h-[54px] w-[100%] flex-col-center"-->
<!--                :class="[`btn${index}`]"-->
<!--              >-->
<!--                <span class="b-rd-[12px] px-[8px] py-[6px] text-sm text-white">查看詳情</span>-->
<!--              </div>-->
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
  //background-image: linear-gradient(180deg, #5387FD 0%, #8BBCFF 100%);
  background-repeat: no-repeat;
  background-size: 100% 100%;
  border-radius: 8px 8px 0 0;
}
.btn0 {
  background-image: linear-gradient(269deg, #C1C1C1 0%, #EAEAEA 100%);
  box-shadow: inset 0 -1px 0 0 #CDCDCD, inset -1px 1px 0 0 #CDCDCD;
  border-radius: 0 10px 10px 0;
  span {
    background-image: linear-gradient(0deg, #FFFFFF 0%, #999999 51%, #FFFFFF 100%);
    border: 1px solid rgba(255,255,255,0.40);
    border-radius: 12px;
  }
}
.item-1 {
  //background-image: linear-gradient(0deg, #FFCC66 8%, #FFB366 100%);
  background-repeat: no-repeat;
  background-size: 100% 100%;
  border-radius: 8px 8px 0 0;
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
  //background-image: linear-gradient(180deg, #11C977 0%, #03F48B 100%);
  background-repeat: no-repeat;
  background-size: 100% 100%;
  border-radius: 8px 8px 0 0;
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
  //background-image: linear-gradient(0deg, #A7ACFF 8%, #736CFF 100%);
  background-repeat: no-repeat;
  background-size: 100% 100%;
  border-radius: 8px 8px 0 0;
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
