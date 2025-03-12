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
  <div class="box mx-[10px] mt-[16px] b-rd-[10px] px-[10px] py-[15px]">
    <p class="mb-[10px] text-left text-md font-500 line-height-[18px] text-assist1">
      最新資訊
    </p>
    <div class="w-full bg-white">
      <div class="item mb-[14px] w-full">
        <div class="w-full flex flex-col">
          <div class="w-[100%]">
            <img :src="bannerList[0]" alt="" class="h-[72px] w-[100%] rounded-[8px]" @click="toPage(`/home/news/detail?id=${newsList[0].id}`)" />
          </div>
          <div class="w-[100%] flex justify-between justify-between">
            <img :src="bannerList[1]" alt="" class="mr-[9px] h-[100%] h-[49%] w-[100%] w-[163px] rounded-[8px]" @click="toPage(`/home/news/detail?id=${newsList[1].id}`)" />
            <img :src="bannerList[2]" alt="" class="h-[100%] h-[49%] w-[100%] w-[163px] rounded-[8px]" @click="toPage(`/home/news/detail?id=${newsList[2].id}`)" />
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
