<script setup lang="ts">
import noticeTitle from '~/assets/images/home/notice_title123.png'
import arrow from '~/assets/images/home/arrow-right.png'

const { t } = useI18n()
const notice = ref('')
const router = useRouter()

function fetchGetNotice() {
  notice.value = t('home.noticeTrend')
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
  <div class="box w-full" @click="toPage('/market')">
    <div class="circle">
      <img :src="arrow" alt="" />
    </div>
    <van-notice-bar
      :text="notice"
      :left-icon="noticeTitle"
      class="!bg-[#FFF6E6] !text-assist1"
    />
  </div>
</template>

<style scoped lang="scss">
:deep(.van-icon__image) {
  width: 22px;
  height: 22px;
  margin-right: 10px;
}

.circle{
  position: absolute;
  width: 26px;
  height: 26px;
  background-color: #fff;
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
