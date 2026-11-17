<script setup lang="ts">
import Verify from '~/components/Verify.vue'
import brandLogo from '~/assets/images/app/logo_text_white.png'

const common = useCommonStore()
const initLoad = computed(() => common.initLoad)
const { fetchGlobalUserInfo, fetchGlobalConfigs } = useGlobalData()
const state = reactive({
  progress: '0%',
})
let verify = true
useHead({
  title: ADMIN_NAME,
  meta: [
    {
      name: 'description',
      content: '',
    },
  ],
  link: [
    {
      rel: 'icon',
      type: 'image/png',
      href: '/favicon.png?v=yongming',
    },
    {
      rel: 'shortcut icon',
      href: '/favicon.ico?v=yongming',
    },
    {
      rel: 'apple-touch-icon',
      href: '/apple-touch-icon.png?v=yongming',
    },
  ],
})

function setInitTime() {
  if (!verify)
    return
  let countTime = 0
  state.progress = '8%'
  const time = setInterval(() => {
    countTime += 1
    state.progress = `${Math.min(100, countTime * 25)}%`
    if (countTime >= 5) {
      common.setInitLoad(false)
      clearInterval(time)
      state.progress = '0%'
    }
  }, 700)
}

function logTime() {
  const styles = [
    'color: white',
    'background: #003087',
    'font-size: 19px',
    'border: 1px solid #FFC20E',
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
watch(initLoad, (newValue) => {
  if (newValue)
    setInitTime()
})
watch(common, (newValue) => {
  if (newValue) {
    console.log(newValue.verify)
    if (newValue.verify) {
      verify = true
      setInitTime()
    }
  }
})
</script>

<template>
  <div v-if="initLoad" class="splash">
    <div v-if="!verify" class="absolute h-full w-full bg-[#F7F7F7]">
      <Verify />
    </div>
    <div class="splash__orb splash__orb--a"></div>
    <div class="splash__orb splash__orb--b"></div>
    <div class="splash__orb splash__orb--c"></div>

    <div class="splash__brand">
      <img :src="brandLogo" class="splash__logo" alt="永明金融" />
      <p class="splash__tag">
        Making life brighter
      </p>
      <div class="splash__progress">
        <div class="splash__track">
          <div class="splash__fill" :style="{ width: state.progress }"></div>
        </div>
      </div>
    </div>
  </div>
  <RouterView v-else />
</template>

<style scoped lang="scss">
.splash {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: linear-gradient(165deg, #003087 0%, #0047AB 48%, #00256A 100%);
}

.splash__orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  background: radial-gradient(circle, rgba(255, 194, 14, 0.22) 0%, rgba(255, 194, 14, 0) 70%);

  &--a {
    top: -80px;
    right: -60px;
    width: 240px;
    height: 240px;
  }

  &--b {
    bottom: 80px;
    left: -90px;
    width: 280px;
    height: 280px;
    opacity: 0.7;
  }

  &--c {
    top: 28%;
    left: 18%;
    width: 90px;
    height: 90px;
    opacity: 0.45;
  }
}

.splash__brand {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 24px;
  text-align: center;
}

.splash__logo {
  display: block;
  width: min(78vw, 280px);
  height: auto;
}

.splash__tag {
  margin: 16px 0 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 13px;
  letter-spacing: 1px;
}

.splash__progress {
  width: 160px;
  margin-top: 36px;
}

.splash__track {
  height: 3px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.18);
  border-radius: 99px;
}

.splash__fill {
  height: 100%;
  background: #FFC20E;
  border-radius: 99px;
  transition: width 0.45s ease;
}
</style>
