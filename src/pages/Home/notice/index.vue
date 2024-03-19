<script setup lang="ts">
import noticeTitle from '~/assets/images/home/notice_title123.png'

const notice = ref('')

async function fetchGetNotice() {
  notice.value = '最新行情如何，查看详情来看看吧！'
  // const res = await getNotice()
  // if (res.code === 200)
  //   notice.value = res.data?.data?.map((item: any, index: number) => `${index + 1}.${item.content}  `)?.join('')
}
onMounted(() => {
  fetchGetNotice()
})
</script>

<template>
  <div class="p-b[10px] px-[15px]">
    <van-notice-bar
      :text="notice"
      :left-icon="noticeTitle"
      class="!bg-[#FFF6E6] !text-assist1"
    />
  </div>
</template>

<style scoped lang="scss">
:deep(.van-icon__image) {
    width: 25px;
    height: 25px;
    margin-right: 6px;
}
</style>
