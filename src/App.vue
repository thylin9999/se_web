<script setup lang="ts">
import initPage from '~/assets/images/app/init_page_bg.png'
import Verify from '~/components/Verify.vue'

const common = useCommonStore()
const initLoad = computed(() => common.initLoad)
const { fetchGlobalUserInfo, fetchGlobalConfigs } = useGlobalData()
const state = reactive({
    progress: '0%',
})

let verify = localStorage.getItem('verify') || common.verify
console.log('verify', verify)
useHead({
    title: ADMIN_NAME,
    meta: [
        {
            name: 'description',
            content:
                '是一个提供全面、专业理财服务的在线平台。我们的目标是帮助用户做出明智的投资决策，实现财务目标。提供股票、基金、债券、保险、退休金等各类投资产品的最新资讯、市场分析、投资策略。',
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
    if (!verify)
        return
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
    <div v-if="initLoad" class="relative h-full w-full overflow-hidden">
        <div v-if="!verify" class="absolute h-full w-full">
            <Verify />
        </div>
        <img :src="initPage" class="w-full" alt="" />
        <span class="bottom-[20px] text-white absolute-row-center">{{
                state.progress
            }}</span>
    </div>
    <RouterView v-else />
</template>
