<script setup lang="ts">
import Verify from '~/components/Verify.vue'

const common = useCommonStore()
const initLoad = computed(() => common.initLoad)
const { fetchGlobalUserInfo, fetchGlobalConfigs } = useGlobalData()
const state = reactive({
  progress: '0%',
})
let verify = true
useHead({
  title: ADMIN_NAME,
  meta: [{ name: 'description', content: '' }],
  link: [
    { rel: 'icon', type: 'image/png', href: '/favicon.png?v=yongfeng' },
    { rel: 'shortcut icon', href: '/favicon.ico?v=yongfeng' },
  ],
})

function setInitTime() {
  if (!verify)
    return
  let countTime = 0
  if (isIOS() && initLoad) {
    const time = setInterval(() => {
      countTime += 1
      state.progress = `${(Math.random() * 10 + countTime * 20).toFixed(0)}%`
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

function logTime() {
  const styles = [
    'color: white',
    'background: #D0121A',
    'font-size: 19px',
    'border: 1px solid #fff',
    'padding: 5px',
  ].join(';')
  console.log(`%c打包时间: ${__APP_INFO__.buildTime}`, styles)
}
logTime()
onMounted(() => {
  setInitTime()
  userToken.getToken() && fetchGlobalUserInfo()
  fetchGlobalConfigs()
})
watch(initLoad, (newValue) => {
  if (newValue)
    setInitTime()
})
watch(common, (newValue) => {
  if (newValue?.verify) {
    verify = true
    setInitTime()
  }
})
</script>

<template>
  <div v-if="initLoad" class="splash">
    <div v-if="!verify" class="splash__overlay">
      <Verify />
    </div>
    <div class="splash__brand">
      <span class="splash__mark">永</span>
      <p class="splash__name">
        永豐銀行
      </p>
      <p class="splash__en">
        Bank SinoPac
      </p>
      <div class="splash__track">
        <div class="splash__fill" :style="{ width: state.progress }"></div>
      </div>
    </div>
  </div>
  <RouterView v-else />
</template>

<style scoped lang="scss">
.splash {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: #D0121A;

  &__overlay {
    position: absolute;
    inset: 0;
    z-index: 2;
    background: #F3F4F6;
  }

  &__brand {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 72%;
    text-align: center;
    color: #fff;
  }

  &__mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72px;
    height: 72px;
    margin-bottom: 16px;
    color: #D0121A;
    font-size: 36px;
    font-weight: 700;
    background: #fff;
    border-radius: 50%;
  }

  &__name {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: 3px;
  }

  &__en {
    margin: 8px 0 0;
    font-size: 12px;
    letter-spacing: 1px;
    opacity: 0.85;
  }

  &__track {
    width: 100%;
    height: 3px;
    margin-top: 28px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.25);
    border-radius: 2px;
  }

  &__fill {
    height: 100%;
    background: #fff;
    transition: width 0.35s ease;
  }
}
</style>
