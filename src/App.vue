<script setup lang="ts">
import initPage from '~/assets/images/app/init_page_bg.png'

const common = useCommonStore()
const initLoad = computed(() => common.initLoad)
const { fetchGlobalUserInfo, fetchGlobalConfigs } = useGlobalData()
const state = reactive({
  progress: '0%',
})

useHead({
  title: ADMIN_NAME,
  meta: [
    {
      name: 'description',
      content:
        '是一個提供全面、專業理財服務的在線平台。我們的目標是幫助用戶做出明智的投資決策，實現財務目標。提供股票、基金、債券、保險、退休金等各類投資產品的最新資訊、市場分析、投資策略。',
    },
  ],
  link: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: '/favicon.ico',
    },
  ],
})

function setInitTime() {
  let countTime = 0
  if (isIOS() && initLoad) {
    const time = setInterval(() => {
      countTime += 1
      state.progress = `${(Math.random() * 10 + countTime * 20).toFixed(2)}%`
      if (countTime > 4) {
        common.setInitLoad(false)
        clearInterval(time)
        state.progress = '0%'
      }
    }, 5000)
  }
  else {
    common.setInitLoad(false)
  }
}

onMounted(() => {
  setInitTime()
  userToken.getToken() && fetchGlobalUserInfo()
  fetchGlobalConfigs()
})
watch(initLoad, (newValue, oldValue) => {
  if (newValue)
    setInitTime()
})
</script>

<template>
  <div v-if="initLoad" class="relative h-full w-full overflow-hidden">
    <img :src="initPage" class="w-full" alt="" />
    <span class="bottom-[20px] text-white absolute-row-center">{{
      state.progress
    }}</span>
  </div>
  <RouterView v-else />
</template>
