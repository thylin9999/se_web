<script setup>
// import noticeIcon from '~/assets/images/home/img_jxw.png'
import closeIcon from '~/assets/images/home/icon_closure_announcement.png'

// {
//   id: 9, // id
//   title: '测试', // 标题
//   status: 0, // 状态0开启1关闭',
//   content: '<p>活动详情：</p><p>    欢迎光临平安财富！</p><p><br></p>', // 内容
//   created_at: '2022-03-22 19:20:25', // 创建时间
// }
const list = ref([])
const commonStore = useCommonStore()
const show = ref(false)
watch(() => commonStore.$state.showAnnounceDialog,
  () => {
    show.value = commonStore.$state.showAnnounceDialog
  }, {
    immediate: true,
    deep: true,
  })
const showDialog = computed(() => {
  return list.value.length > 0 && !!show.value
})
const showInfo = computed(() => {
  return showDialog ? list.value[0] : {}
})
async function fetchData() {
  try {
    const { data, code } = await getAppAdvertizement()
    // data.data.push({
    //   id: 9, // id
    //   title: '测试', // 标题
    //   status: 0, // 状态0开启1关闭',
    //   content: '<p>活动详情：</p><p>    欢迎光临平安财富！</p><p><br></p>', // 内容
    //   created_at: '2022-03-22 19:20:25', // 创建时间
    // })
    if (code === 200)
      list.value = [].concat(data.data)
  }
  catch (e) {
    console.log(e, '出错了')
  }
}
onBeforeMount(() => {
  fetchData()
})

function close() {
  commonStore.setNoticeDialog(false)
}
</script>

<template>
  <van-dialog v-model:show="showDialog" width="280" class="notice-dialog" :show-confirm-button="false">
    <div class="position-relative px-[20px] pb-[60px] pt-[30px] container" @click="close">
      <img class="position-absolute right-[15px] top-[20px] h-[19px] w-[19px]" :src="closeIcon" alt="" />
      <div class="flex-center">
<!--        <img class="h-[65px] w-[45px]" :src="noticeIcon" alt="" />-->
        <span class="ml-[10px] text-xxl font-500 text-[#FF5533]">重要なお知らせ</span>
      </div>
      <div v-if="showDialog" class="text-base font-400 lh-[20px] text-assist1" v-html="showInfo.content"></div>
    </div>
  </van-dialog>
</template>

<style lang="scss" scoped>
.container {
  box-shadow: inset 1px 1px 4px 1px #FF5533;
  border-radius: 9px;
  background-color: #fff;
}
</style>
