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
        '包括的かつ専門的な金融サービスを提供するオンライン プラットフォームです。 私たちの目標は、ユーザーが情報に基づいた投資決定を行い、財務目標を達成できるよう支援することです。 株式、ファンド、債券、保険、年金などのさまざまな投資商品の最新情報、マーケット分析、投資戦略を提供します。',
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
console.log('test')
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
    }, 1000)
  }
  else {
    common.setInitLoad(false)
  }
}
// 打印时间
function logTime() {
  // 1. 将css样式内容放入数
  const styles = [
    'color: white',
    'background: green',
    'font-size: 19px',
    'border: 1px solid #fff',
    'text-shadow: 2px 2px black',
    'padding: 5px',
  ].join(';')
  console.log(
      `%c打包时间: ${__APP_INFO__.buildTime}`,
      styles,
  )
}
logTime()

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
