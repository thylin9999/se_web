<script setup lang="ts">
import TotalBalance from './TotalBalance.vue'
import roomCard from './roomCard.vue'
import tradeBg from '~/assets/images/trade/trade_bg.png'
import vip2 from '~/assets/images/trade/vip2.png'
import vip3 from '~/assets/images/trade/vip3.png'
import vip4 from '~/assets/images/trade/vip4.png'
import vip5 from '~/assets/images/trade/vip5.png'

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
      bg: '#F5F5F5',
      text: '#323232',
      icon: vip5,
      label: '通常の倉庫',
    },
    4: {
      bg: '#FFF7F0',
      text: '#927950',
      icon: vip4,
      label: 'VIP倉庫',
    },
    3: {
      bg: '#F0F2FF',
      text: '#373580',
      icon: vip3,
      label: 'VIP倉庫',
    },
    2: {
      bg: '#F7F0FF',
      text: '#63367B',
      icon: vip2,
      label: 'ダイヤモンド倉庫',
    },
  }
  const {code, data} = await getRooms()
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

onMounted(() => {
  getTotalRooms()
})
</script>

<template>
  <div class="body h-full bg-[#FAFAFA]">
    <div class="h-full w-full px-[18px]">
      <span class="display-block w-full text-center text-[22px] font-500 line-height-[44px] text-[#222]">产品</span>
      <div
        class="w-full" :style="{
          backgroundImage: `url(${tradeBg})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% 100%',
          backgroundPosition: 'center 45px',
        }"
      >
        <TotalBalance/>
        <div class="mt-[50px] w-full">
          <div class="title w-full flex-center p-[10px] text-center">
            <span
              class="display-inline-block h-[2px] w-[60px]" :style="{
                backgroundImage: `linear-gradient(270deg, #FB7633 0%, rgba(244,91,61,0.00) 100%)`,
              }"
            ></span>
            <span class="text-[16px] color-[#996500]">取引ポジションの選択</span>
            <span
              class="display-inline-block h-[2px] w-[60px]" :style="{
                backgroundImage: `linear-gradient(270deg, rgba(244,91,61,0.00) 0%, #FB7633 100%)`,
              }"
            ></span>
          </div>
          <div class="list flex-col-center">
            <template v-for="room in rooms" :key="room.id">
              <room-card :room="room"/>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.body {
  min-height: calc(100vh - 55px);
  background: linear-gradient(180deg, #00B880 0%, #CAF8ED 100%);

  .row {
    box-shadow: 0px 2px 10px 0px #B1B1B13F;
    border-radius: 10px;

    .trade-count {
      border-radius: 5px 0 5px 0;
    }
  }
}
</style>
