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
  <div class="notice my-[20px] w-[100%] rounded-[0px] bg-[#FFE5EE] text-[#CE0058]">
    <van-notice-bar
      :text="notice"
      :left-icon="noticeTitle"
    />
  </div>
</template>

<style scoped lang="scss">
.notice{
  //color: #CE0058!important;
  overflow: hidden;
  //background-image: linear-gradient(to right, #FF791F 0%, #F3C8AA 100%);
}
:deep(.van-icon__image) {
  width: 15px;
  height: 15px;
  margin-right: 6px;
}
:deep(.van-notice-bar) {
  color:#CE0058;
  font-size: 12px;
  height: 30px;
  background-color: rgba(250,250,250,0);
  //border: 1px solid #fafafa;
}
</style>
