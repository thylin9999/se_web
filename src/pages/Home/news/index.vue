<script setup lang="ts">
import news_banner_01 from '~/assets/images/home/news_banner_01.png'
import news_banner_02 from '~/assets/images/home/news_banner_03.png'
import news_banner_03 from '~/assets/images/home/news_banner_02.png'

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
    <div class="hot-recommend-box w-full flex-col-top-center rounded-3 bg-white">
      <div class="item mb-[14px] w-full">
        <div class="p-[10px] text-[#755820]">
          熱門推薦
        </div>
        <div class="h-[200px] w-full flex flex-evenly py-[5px]">
          <img
            :src="bannerList[0]" alt="" class="img-cover w-[30%] rounded-[8px]"
            @click="toPage(`/home/news/detail?id=${newsList[0].id}`)"
          />
          <img
            :src="bannerList[1]" alt="" class="img-cover w-[30%] rounded-[8px]"
            @click="toPage(`/home/news/detail?id=${newsList[1].id}`)"
          />
          <img
            :src="bannerList[2]" alt="" class="img-cover w-[30%] rounded-[8px]"
            @click="toPage(`/home/news/detail?id=${newsList[2].id}`)"
          />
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

.hot-recommend-box {
  background: linear-gradient(#fdf3ea 0%, #fdf7f0 7.25%, #fcfaf7 12.46%, #fff 19.26%, #fff 100%);
}
</style>
