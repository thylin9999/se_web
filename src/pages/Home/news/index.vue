<script setup lang="ts">
import news_banner_01 from '~/assets/images/home/news_banner_01.png'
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
  <div class="mt-[10px] mt-[10px] w-full flex-col-top-center px-[15px]">
    <div class="w-full flex-col-top-center rounded-3 bg-white">
      <div class="item mb-[14px] w-full">
        <div class="p-[10px] text-[#755820]">
          最新资讯
        </div>
        <div class="h-[200px] w-full flex flex-col py-[5px]">
          <div class="van-row--justify-space-around w-[100%] flex">
            <img
              :src="bannerList[0]" alt="" class="h-[80px] img-cover w-[48%] rounded-[8px]"
              @click="toPage(`/home/news/detail?id=${newsList[0].id}`)"
            />
            <img
              :src="bannerList[1]" alt="" class="h-[80px] img-cover w-[48%] rounded-[8px]"
              @click="toPage(`/home/news/detail?id=${newsList[1].id}`)"
            />
          </div>
          <div class="van-row--justify-space-around w-[100%] flex p-t[6px]">
            <img
              :src="bannerList[2]" alt="" class="h-[80px] img-cover w-[98%] rounded-[8px]"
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
