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
  <div class="w-full flex-col-top-center px-[15px]">
    <div class="w-full flex-col-top-center rounded-3">
      <div class="item mb-[14px] w-full">
<!--        <div class="p-[10px] text-[20px] text-[#755820]">-->
<!--          熱門推薦-->
<!--        </div>-->
        <div class="h-[174px] w-full flex justify-around py-[5px]">
          <div class="w-[45%]">
            <img
              :src="bannerList[0]" alt="" class="h-[100%] w-[100%] rounded-[6px] bg-cover bg-[#F5F7FB]"
              @click="toPage(`/home/news/detail?id=${newsList[0].id}`)"
            />
          </div>
          <div class="w-[48%] flex flex-col justify-around">
            <img
              :src="bannerList[1]" alt="" class="h-[48%] w-[96%] rounded-[6px]"
              @click="toPage(`/home/news/detail?id=${newsList[1].id}`)"
            />
            <img
              :src="bannerList[2]" alt="" class="h-[48%] w-[96%] rounded-[6px]"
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
