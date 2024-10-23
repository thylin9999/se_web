<script setup lang="ts">
import news_banner_01 from '~/assets/images/home/news_banner_02.png'
import news_banner_02 from '~/assets/images/home/news_banner_01.png'
import news_banner_03 from '~/assets/images/home/news_banner_03.png'

const bannerList: Record<number, string> = {
  0: news_banner_02,
  1: news_banner_03,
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
  <div class=" box px-[10px] b-rd-[10px] py-[15px] mx-[10px]">
    <p class="text-md text-assist1 line-height-[18px] text-left mb-[10px] font-500">最新資訊</p>
    <div class="w-full bg-white">
      <div class="item mb-[14px] w-full"
      >
        <div class="w-full flex justify-between">
          <div class="w-[50%]">
            <img :src="bannerList[0]" alt="" class="w-[100%] h-[100%] rounded-[8px]" @click="toPage(`/home/news/detail?id=${newsList[0].id}`)"/>
          </div>
          <div class="flex flex-col justify-between w-[49%]">
            <img :src="bannerList[1]" alt="" class="w-[100%] h-[100%] mr-[9px] rounded-[8px] w-[163px] h-[49%]" @click="toPage(`/home/news/detail?id=${newsList[1].id}`)"/>
            <img :src="bannerList[2]" alt="" class="w-[100%] h-[100%] rounded-[8px] w-[163px] h-[49%]" @click="toPage(`/home/news/detail?id=${newsList[2].id}`)"/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.box {
  background: #FFFFFF;
  box-shadow: 0 2px 8px 0 rgba(0,0,0,0.10);
  //background-image: linear-gradient(179deg, #FEE5E5 0%, #FFF5F5 100%);
}

.img-list{
  display: flex;
  justify-content: space-around;
}

:deep() {
  .news-content {
    p {
      line-height: 18px;
    }
  }
}
</style>
