<script setup lang="ts">
import noticeTitle from '~/assets/images/home/notice_title123.png'
import arrow from '~/assets/images/home/arrow-right.png'

const notice = ref('')
const router = useRouter()

function fetchGetNotice() {
  notice.value = '最新行情，查看詳情來看看吧！'
  // const res = await getNotice()
  // if (res.code === 200)
  //   notice.value = res.data?.data?.map((item: any, index: number) => `${index + 1}.${item.content}  `)?.join('')
}

function toPage(path: string) {
  router.push(path)
}

onMounted(() => {
  fetchGetNotice()
})
</script>

<template>
  <div class="box px-[15px] p-b[10px]" @click="toPage('/market')">
    <div class="circle">
      <img :src="arrow" alt="" />
    </div>
    <van-notice-bar
      color="#fff"
      :text="notice"
      :left-icon="noticeTitle"
    />
  </div>
</template>

<style scoped lang="scss">
:deep(.van-icon__image) {
  width: 22px;
  height: 22px;
  margin-right: 10px;
}

:deep(.van-notice-bar) {
  background-image: linear-gradient(180deg, #00344D 0%, #006799 100%);
  border-radius: 0 0 8px 8px;
}

.box{
  position: relative;
  
}

.circle{
  position: absolute;
  width: 26px;
  height: 26px;
  z-index: 999;
  right:  30px;
  top: 7px;
  border-radius: 13px;
  img{
    display: block;
    width: 10px;
    margin: 4px auto ;
  }
}
</style>
