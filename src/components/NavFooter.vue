<script setup lang="ts">
import home from '~/assets/images/icons/icon_home.png'
import homeActive from '~/assets/images/icons/icon_home_active.png'
import market from '~/assets/images/icons/icon_market.png'
import marketActive from '~/assets/images/icons/icon_market_active.png'

// import trade from '~/assets/images/icons/icon_trade.png'
// import tradeActive from '~/assets/images/icons/icon_trade_active.png'
import trade from '~/assets/images/icons/icon_zx.png'
import tradeActive from '~/assets/images/icons/icon_zx_active.png'

// import trade from '~/assets/images/icons/icon_trade.png'
import customer from '~/assets/images/icons/icon_customer.png'
import customerActive from '~/assets/images/icons/icon_customer_active.png'
import my from '~/assets/images/icons/icon_my.png'
import myActive from '~/assets/images/icons/icon_my_active.png'

const { toNewWindow } = useNewWindow()
const common = useCommonStore()
const route = useRoute()
const router = useRouter()
const navList = [
  {
    name: '首頁',
    path: '/',
    icon: home,
    activeIcon: homeActive,
  },
  {
    name: '交易',
    path: '/trade',
    icon: market,
    activeIcon: marketActive,
  },
  {
    name: '客服',
    path: '/customer',
    // path: common.config.kefu_link,
    icon: customer,
    // type: 'link',
    activeIcon: customerActive,
  },
  {
    name: '資訊',
    path: '/market',
    icon: trade,
    activeIcon: tradeActive,
  },

  {
    name: '我的',
    path: '/my',
    icon: my,
    activeIcon: myActive,
  },
]
function toPage(path: string, type?: string) {
  // console.log(path)
  if (path && path === '/customer')
    window.location.href = common.config.kefu_link2

  else if (path && path === '/market')
    window.location.href = common.config.zixun_link

  else router.push(path)
  // router.push(path)
}
</script>

<template>
  <div class="fixed bottom-0 left-0 right-0 z-[99] h-[54px] w-full bg-white">
    <div class="relative h-full w-full flex-between-center">
      <div
        v-for="(item, index) in navList"
        :key="index"
        class="flex-col-center"
        @click="toPage(item.path, item.type)"
      >
        <div
          class="h-full w-[70px] flex-col-center"
        >
          <img
            :src="route.path === item.path ? item.activeIcon : item.icon"
            alt=""
            class="mb-[4px] w-[25px]"
          />
          <span
            :class="route.path === item.path ? 'text-[#0099E6]' : 'text-[#8A7C7C]'"
          >{{ item.name }}</span>
        </div>
        <!--        <div v-else class="mx-[20px] flex-center"> -->
        <!--          <div -->
        <!--            class="absolute top-[-15px] h-[60px] w-[60px] flex-center rounded-[50%] bg-white" -->
        <!--          > -->
        <!--            <img :src="item.activeIcon" alt="" class="w-[45px]" /> -->
        <!--          </div> -->
        <!--        </div> -->
      </div>
    </div>
  </div>
</template>

<style scoped></style>
