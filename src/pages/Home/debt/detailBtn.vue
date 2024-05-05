<script setup lang="ts">
import noticeTitle from '~/assets/images/home/notice_title.png'

const notice = ref('')

async function fetchGetNotice() {
  const res = await getNotice()
  if (res.code === 200)
    notice.value = res.data?.data?.map((item: any, index: number) => `${index + 1}.${item.content}  `)?.join('')
}
onMounted(() => {
  fetchGetNotice()
})
</script>

<template>
  <div class="notice">
    <van-notice-bar
      color="#917350"
      :text="notice"
      :left-icon="noticeTitle"
    />
  </div>
</template>

<style scoped lang="scss">
.notice{
  width: 100%;
  margin: auto;
  border-radius: 5px;
  // color: #917350!important;
  overflow: hidden;
  background-color: transparent;
}
:deep(.van-icon__image) {
  width: 15px;
  height: 15px;
  margin-right: 6px;
}
:deep(.van-notice-bar) {
  // color:#917350;
  font-size: 14px;
  height: 30px;
  line-height: 30px;
  background-color:  rgb(145, 115, 80, 0.1);
}
</style>
