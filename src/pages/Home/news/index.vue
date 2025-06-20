<script setup lang="ts">
import news_banner_01 from '~/assets/images/home/news_banner_02.png'
import news_banner_02 from '~/assets/images/home/news_banner_02.png'
import news_banner_03 from '~/assets/images/home/news_banner_03.png'

const bannerList: Record<number, string> = {
  0: news_banner_01,
  1: news_banner_02,
  2: news_banner_03,
}

const newsList = ref<any[]>([])

const router = useRouter()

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
  <div class="z-100 mt-[10px] mt-[10px] w-full flex-col-top-center px-[15px]">
    <div class="w-full flex-col-top-center rounded-3">
      <div class="item w-full">
        <!--        <div class="p-[10px] text-[#000]"> -->
        <!--          最新资讯 -->
        <!--        </div> -->
        <!-- 上2  下1布局 -->
        <!--                <div class="h-[180px] w-full flex flex-col py-[5px]"> -->
        <!--                  <div class="van-row&#45;&#45;justify-space-around w-[100%] flex"> -->
        <!--                    <img -->
        <!--                      :src="bannerList[0]" alt="" class="h-[80px] w-[48%] rounded-[8px]" -->
        <!--                      @click="toPage(`/home/news/detail?id=${newsList[0].id}`)" -->
        <!--                    /> -->
        <!--                    <img -->
        <!--                      :src="bannerList[1]" alt="" class="h-[80px] w-[48%] rounded-[8px]" -->
        <!--                      @click="toPage(`/home/news/detail?id=${newsList[1].id}`)" -->
        <!--                    /> -->
        <!--                  </div> -->
        <!--                  <div class="van-row&#45;&#45;justify-space-around w-[100%] flex p-t[6px]"> -->
        <!--                    <img -->
        <!--                      :src="bannerList[2]" alt="" class="h-[90px] w-[98%] rounded-[8px]" -->
        <!--                      @click="toPage(`/home/news/detail?id=${newsList[2].id}`)" -->
        <!--                    /> -->
        <!--                  </div> -->
        <!--                </div> -->

        <!-- 纵向三列 -->
        <!--        <div class="w-full py-[5px]"> -->
        <!--          <div class="van-row&#45;&#45;justify-space-around w-[100%] flex-col"> -->
        <!--            <img -->
        <!--              :src="bannerList[0]" alt="" class="h-[80px] w-[100%] rounded-[1px]" -->
        <!--              @click="toPage(`/home/news/detail?id=${newsList[0].id}`)" -->
        <!--            /> -->
        <!--            <img -->
        <!--              :src="bannerList[1]" alt="" class="mt-[6px] h-[80px] w-[100%] rounded-[1px]" -->
        <!--              @click="toPage(`/home/news/detail?id=${newsList[1].id}`)" -->
        <!--            /> -->
        <!--            <img -->
        <!--              :src="bannerList[2]" alt="" class="mt-[6px] h-[90px] w-[100%] rounded-[1px]" -->
        <!--              @click="toPage(`/home/news/detail?id=${newsList[2].id}`)" -->
        <!--            /> -->
        <!--          </div> -->
        <!--        </div> -->

        <!-- 横向三列 -->
        <div class="w-full overflow-auto py-[5px]">
          <div class="w-[100%] flex justify-between">
            <img
              :src="bannerList[0]" alt="" class="h-[80px] w-[35%] rounded-[1px]"
              @click="toPage(`/home/news/detail?id=${newsList[0].id}`)"
            />
            <img
              :src="bannerList[1]" alt="" class="mt-[6px] h-[80px] w-[35%] rounded-[1px]"
              @click="toPage(`/home/news/detail?id=${newsList[1].id}`)"
            />
            <img
              :src="bannerList[2]" alt="" class="mt-[6px] h-[90px] w-[20%] rounded-[1px]"
              @click="toPage(`/home/news/detail?id=${newsList[2].id}`)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep() {
  .news-content {
    p {
      line-height: 18px;
    }
  }
}
</style>
