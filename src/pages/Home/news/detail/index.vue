<script setup lang="ts">
import active from '~/assets/images/banner/active.jpg'
const newsDetail = ref<any>()
const route = useRoute()
const ac_id: any = route.query.id
const title: any = route.query.title
async function fetchGetNews() {
  const res = await getNewsDetail({
    info_id: route.query.id! as string,
  })
  if (res.code === 200) {
    newsDetail.value = {
      ...res.data,
      content: res.data.content?.replace(
        /<p>|<\/p>|&lt;p&gt;|&lt;\/p&gt;|\r\n|/g,
        '',
      ),
    }
  }
}
onMounted(() => {
  fetchGetNews()
})
</script>

<template>
  <div class="w-full bg-white">
    <NavBar :title="title" />
    <div class="w-full p-[20px]">
      <!--      <div class="mb-[20px] text-center text-md font-500"> -->
      <!--        {{ newsDetail?.title }} -->
      <!--      </div> -->
<!--      <div v-if=""></div>-->
      <div v-if="ac_id == 12">
        <img style="width: 100%" :src="active" alt="">
      </div>
      <div v-else class="news-content" v-html="newsDetail?.content"></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.news-content {
    line-height: 20px;
}
:deep() {
    .news-content {
        div {
            line-height: 20px;
        }
        p {
            line-height: 20px;
        }
        font {
            display: block;
            margin: 15px 0;
            line-height: 20px;
        }
        img {
            width: 100%;
        }
    }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
