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
  { id: 0, label: '', label2: '限時優惠，最高回饋1.2%', img: news_banner_01, icon: icon1 },
  { id: 1, label: '', label2: '了解最新市場動態', img: news_banner_02, icon: icon2 },
  { id: 2, label: '', label2: '保護您的資產安全', img: news_banner_03, icon: icon3 },
]

const activeIndex = ref(0) // 默认选中 11111

// function selectOption(index: number) {
//   activeIndex.value = index
// }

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
  <div class="z-100 w-full flex-col-top-center px-[10px]">
    <div class="w-full flex-col-top-center rounded-2 bg-white">
      <div class="item w-full">
        <div class="com-shadow mt-[20px] rounded-2">
          <p class="p-[15px] pb-[0] text-[16px] font-bold">
            最新資訊
          </p>
          <div class="fl flex">
            <!-- 左侧选项 -->
            <div class="m-[10px] w-[40%] flex flex-1 flex-col">
              <div
                v-for="(opt, index) in options"
                :key="opt.id"
                class="option-active relative flex cursor-pointer items-center justify-start p-[10px]"
                @click="toPage(`/home/news/detail?id=${newsList[index].id}`)"
              >
                <img class="mr-[10px] h-[50px] w-[50px]" :src="opt.icon" alt="" />
                <div class="flex flex-col">
                  <span class="mb-[4px] py-[4px] text-[16px] text-[#292A2C] transition">{{ newsList[index]?.title }}</span>
                  <span class="text-[10px] text-[#676769]">{{ opt.label2 }}</span>
                </div>
              </div>
            </div>

            <!-- 右侧图片 -->
            <!--            <div class="flex items-center justify-center"> -->
            <!--              <img -->
            <!--                class="h-[200px] w-[200px] border rounded-md p-[4px]" -->
            <!--                :src="options[activeIndex].img" -->
            <!--                alt="banner" -->
            <!--                @click="toPage(`/home/news/detail?id=${newsList[activeIndex].id}`)" -->
            <!--              /> -->
            <!--            </div> -->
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
  left: 0%; /* 稍微缩进一点 */
  width: 100%;
  height: 1px;
  background-color: #eee;
}
</style>
