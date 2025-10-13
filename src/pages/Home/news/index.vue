<script setup lang="ts">
import news_banner_01 from '~/assets/images/home/news_banner_01.png'
import news_banner_02 from '~/assets/images/home/news_banner_02.png'
import news_banner_03 from '~/assets/images/home/news_banner_03.png'

import icon1 from '~/assets/images/home/news/icon1.png'
import icon2 from '~/assets/images/home/news/icon2.png'
import icon3 from '~/assets/images/home/news/icon3.png'

const newsList = ref<any[]>([])
const router = useRouter()
const options = [
  { id: 0, label: '尊享奬賞', img: news_banner_01, icon: icon1 },
  { id: 1, label: '投資風向', img: news_banner_02, icon: icon2 },
  { id: 2, label: '財富須知', img: news_banner_03, icon: icon3 },
]

const activeIndex = ref(0) // 默认选中 11111

function selectOption(index: number) {
  activeIndex.value = index
}
function toPage(path: string) {
  router.push(path)
}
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
  <div class="z-100 mt-[10px] w-full flex-col-top-center px-[15px]">
    <div class="w-full flex-col-top-center rounded-2" style="box-shadow: 0 0 5px rgba(255, 105, 180, 0.6);">
      <div class="item w-full">
        <div class="com-shadow mt-[20px] rounded-2">
          <p class="p-[15px] text-[16px] font-bold">
            熱門推薦
          </p>
          <div class="flex">
            <!-- 左侧选项 -->
            <div class="com-shadow m-[10px] w-[40%] flex flex-1 flex-col">
              <div
                v-for="(opt, index) in options"
                :key="opt.id"
                class="relative flex cursor-pointer items-center justify-evenly p-[10px]"
                :class="activeIndex === index ? 'option-active' : 'text-gray-700'"
                @click="selectOption(index)"
              >
                <img class="h-[32px] w-[32px]" :src="opt.icon" alt="" />
                <span
                  class="p-[4px] transition"
                  :class="activeIndex === index ? 'text-[#C7162E]' : 'text-gray-700'"
                >
                  {{ opt.label }}
                </span>
              </div>
            </div>

            <!-- 右侧图片 -->
            <div class="flex items-center justify-center">
              <img
                class="h-[200px] w-[200px] border rounded-md p-[4px]"
                :src="options[activeIndex].img"
                alt="banner"
                @click="toPage(`/home/news/detail?id=${newsList[activeIndex].id}`)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
/* 整个图标 + 文字加下划线 */
.option-active {
  color: #C7162E;
  position: relative;
}

.option-active::after {
  content: "";
  position: absolute;
  bottom: 8px; /* 下划线在最底部 */
  left: 10%; /* 稍微缩进一点 */
  width: 80%;
  height: 1px;
  background-color: #C7162E;
}
</style>
