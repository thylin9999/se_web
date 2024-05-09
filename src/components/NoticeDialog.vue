<script setup>
import noticeIcon from '~/assets/images/home/img_jxw.jpg'
import closeIcon from '~/assets/images/home/icon_closure_announcement.jpg'
import bg from '~/assets/images/home/bg.jpg'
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
    console.log(commonStore.$state.showAnnounceDialog, 'commonStore.$state.showAnnounceDialog')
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
  <van-dialog v-model:show="showDialog" width="80%" class="notice-dialog" :show-confirm-button="false">
    <div class="position-relative px-[20px] pb-[30px] pt-[30px] container" :style="{
    backgroundImage: `url(${bg})`
  }">
      <img class="position-absolute right-[15px] top-[20px] h-[19px] w-[19px]" :src="closeIcon" alt="" @click="close" />
      <div class="flex-col-center">
        <img class=" w-[100px]" :src="noticeIcon" alt="" />
        <span class="ml-[10px] mt-[10px] font-700 text-[30px] font- text-black">重要通知</span>
      </div>
      <div v-if="showDialog" class="text-md mt-[10px] font-500 lh-[24px] text-assist1" v-html="showInfo.content">
      </div>
    </div>
  </van-dialog>
</template>

<style lang="scss" scoped>
.container {
  border-radius: 9px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
</style>
