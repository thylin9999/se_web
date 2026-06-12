<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

// 假设这些是你原有的图标导入，请根据实际情况替换为对应颜色的图标
import icon1 from '~/assets/images/home/news/icon1.png'
import icon2 from '~/assets/images/home/news/icon2.png'
import icon3 from '~/assets/images/home/news/icon3.png'

const router = useRouter()
const newsList = ref<any[]>([])

// 根据设计稿调整了 options 数据结构，增加了 desc 和高亮字段
const options = [
  {
    id: 12,
    title: '交銀金融 回馈金活动',
    desc: '限时优惠，最高回馈',
    highlight: '1.2%',
    icon: icon1,
    bgClass: 'bg-orange-50' // 图标背景色
  },
  {
    id: 13,
    title: '投资者的提示',
    desc: '了解最新',
    highlight: '市场动态',
    icon: icon2,
    bgClass: 'bg-blue-50'
  },
  {
    id: 16,
    title: '防诈骗提醒',
    desc: '保护您的',
    highlight: '资金安全',
    icon: icon3,
    bgClass: 'bg-yellow-50'
  },
]

function toPage(path: string) {
  router.push(path)
}

// 保留你原有的接口请求逻辑
async function fetchGetNews() {
  const res = await getNews()
  if (res.code === 200) {
    newsList.value = res.data?.data?.map((item: any) => {
      item.content = item.content.replace(/<p>|<\/p>|&lt;p&gt;|&lt;\/p&gt;|\r\n|/g, '')
      return item
    })
  }
}

onMounted(() => {
  fetchGetNews()
})
</script>

<template>
  <div class="w-full px-[15px] mt-[10px] z-10">
    <div class="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-[15px]">

      <div class="flex justify-between items-end mb-[15px]">
        <div class="flex items-baseline gap-[8px]">
          <h2 class="text-[20px] font-bold text-gray-900 leading-none">最新资讯</h2>
          <span class="text-[14px] text-gray-500 leading-none">抓住好基会</span>
        </div>
        <span
          class="text-[15px] text-blue-600 cursor-pointer hover:opacity-80"
          @click="toPage('zixun')"
        >
          更多
        </span>
      </div>

      <div class="flex flex-col">
        <div
          v-for="(item, index) in options"
          :key="item.id"
          class="flex items-center py-[15px] cursor-pointer hover:bg-gray-50 transition-colors"
          :class="{ 'border-b border-gray-100': index !== options.length - 1 }"
          @click="toPage(`/home/news/detail?id=${item.id}&title=${item.title}`)"
        >
          <div
            class="w-[48px] h-[48px] rounded-xl flex items-center justify-center mr-[15px] shrink-0"
            :class="item.bgClass"
          >
            <img class="w-[100%] h-[100%] object-contain" :src="item.icon" :alt="item.title" />
          </div>

          <div class="flex-1 flex flex-col justify-center">
            <div class="text-[16px] text-gray-800 mb-[4px] font-medium">
              {{ item.title }}
            </div>
            <div class="text-[14px] text-gray-400">
              {{ item.desc }}<span v-if="item.highlight" class="text-blue-500">{{ item.highlight }}</span>
            </div>
          </div>

          <div class="text-gray-300 ml-[10px]">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 18l6-6l-6-6"/>
            </svg>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped lang="scss">
/* 此处移除了原先复杂的选项卡样式，Tailwind 已经处理了绝大部分 UI。
   如需补充特定样式可在此添加 */
</style>

<!--<style scoped lang="scss">-->
<!--/* 整个图标 + 文字加下划线 */-->
<!--.option-active {-->
<!--  color: #2563eb;-->
<!--  position: relative;-->
<!--}-->

<!--.option-active::after {-->
<!--  content: "";-->
<!--  position: absolute;-->
<!--  bottom: 8px; /* 下划线在最底部 */-->
<!--  left: 10%; /* 稍微缩进一点 */-->
<!--  width: 80%;-->
<!--  height: 1px;-->
<!--  background-color: #2563eb;-->
<!--}-->
<!--</style>-->
