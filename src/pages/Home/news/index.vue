<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

// 假设这些是你原有的图标导入，请根据实际情况替换为对应颜色的图标
import icon1 from '~/assets/images/home/news/icon1.png'
import icon2 from '~/assets/images/home/news/icon2.png'
import icon3 from '~/assets/images/home/news/icon3.png'

const { t } = useI18n()
const router = useRouter()
const newsList = ref<any[]>([])

const options = computed(() => [
  {
    id: 12,
    title: t('home.rebateActivity'),
    desc: t('home.rebateDesc'),
    highlight: '1.2%',
    icon: icon1,
    bgClass: 'bg-orange-50',
  },
  {
    id: 13,
    title: t('home.investorTip'),
    desc: t('home.investorDesc'),
    highlight: t('home.marketDynamic'),
    icon: icon2,
    bgClass: 'bg-blue-50',
  },
  {
    id: 16,
    title: t('home.antiFraud'),
    desc: t('home.antiFraudDesc'),
    highlight: t('home.fundSafety'),
    icon: icon3,
    bgClass: 'bg-yellow-50',
  },
])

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
  <div class="z-10 mt-[10px] w-full px-[15px]">
    <div class="w-full border border-gray-100 rounded-xl bg-white p-[15px] shadow-sm">
      <div class="mb-[15px] flex items-end justify-between">
        <div class="flex items-baseline gap-[8px]">
          <h2 class="text-[20px] font-bold leading-none text-gray-900">
            {{ t('home.latestNews') }}
          </h2>
          <span class="text-[14px] leading-none text-gray-500">{{ t('home.catchChance') }}</span>
        </div>
        <span
          class="cursor-pointer text-[15px] text-blue-600 hover:opacity-80"
          @click="toPage('zixun')"
        >
          {{ t('common.more') }}
        </span>
      </div>

      <div class="flex flex-col">
        <div
          v-for="(item, index) in options"
          :key="item.id"
          class="flex cursor-pointer items-center py-[15px] transition-colors hover:bg-gray-50"
          :class="{ 'border-b border-gray-100': index !== options.length - 1 }"
          @click="toPage(`/home/news/detail?id=${item.id}&title=${item.title}`)"
        >
          <div
            class="mr-[15px] h-[48px] w-[48px] flex shrink-0 items-center justify-center rounded-xl"
            :class="item.bgClass"
          >
            <img class="h-[100%] w-[100%] object-contain" :src="item.icon" :alt="item.title" />
          </div>

          <div class="flex flex-1 flex-col justify-center">
            <div class="mb-[4px] text-[16px] font-medium text-gray-800">
              {{ item.title }}
            </div>
            <div class="text-[14px] text-gray-400">
              {{ item.desc }}<span v-if="item.highlight" class="text-blue-500">{{ item.highlight }}</span>
            </div>
          </div>

          <div class="ml-[10px] text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 18l6-6l-6-6" />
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

<!-- <style scoped lang="scss"> -->
<!-- /* 整个图标 + 文字加下划线 */ -->
<!-- .option-active { -->
<!--  color: #2563eb; -->
<!--  position: relative; -->
<!-- } -->

<!-- .option-active::after { -->
<!--  content: ""; -->
<!--  position: absolute; -->
<!--  bottom: 8px; /* 下划线在最底部 */ -->
<!--  left: 10%; /* 稍微缩进一点 */ -->
<!--  width: 80%; -->
<!--  height: 1px; -->
<!--  background-color: #2563eb; -->
<!-- } -->
<!-- </style> -->
