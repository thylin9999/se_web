<script setup lang="ts">
import news_banner_01 from '~/assets/images/home/news_banner_01.png'
import news_banner_02 from '~/assets/images/home/news_banner_02.png'
import news_banner_03 from '~/assets/images/home/news_banner_03.png'

const bannerList: Record<number, string> = {
  0: news_banner_03,
  1: news_banner_02,
  2: news_banner_01,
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
    <div class="h-[44px] w-full bg-top-cover">
      <span class="text-lg font-500 text-[#664747]">
        最新資訊
      </span>
    </div>
    <div class="w-full flex-col-top-center bg-white">
      <div
        v-for="(item, index) in newsList" :key="index" class="item mb-[14px] w-full px-[8px]"
        @click="toPage(`/home/news/detail?id=${item.id}`)"
      >
        <div class="w-full flex-start-center py-[5px]">
          <div class="h-[100px] w-[100px]">
            <img :src="bannerList[index]" alt="" class="img-cover rounded-[8px]" />
          </div>
          <div class="ml-[8.5px] w-[188px]">
            <p class="news-content line-clamp-2 mb-[25px] text-wrap-ellipsis" v-html="item.title">
            </p>
            <span class="text-sm text-assist4">{{ item.created_at }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.item {
  background-image: linear-gradient(179deg, #FEE5E5 0%, #FFF5F5 100%);
}
:deep() {
  .news-content {
    p {
      line-height: 18px;
    }
  }
}
</style>
