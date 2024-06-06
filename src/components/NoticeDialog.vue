<script setup>
import noticeIcon from '~/assets/images/home/img_jxw.png'
import closeIcon from '~/assets/images/home/icon_closure_announcement.jpg'
import bg from '~/assets/images/home/bg.png'

const list = ref([
// {
//   id: 9, // id
//   title: '测试', // 标题
//   status: 0, // 状态0开启1关闭',
//   content: '<p>活动详情：</p><p>    近期，平台上出现不法分子通过非法账户，利用“宏富理财”进行违规认购等开展非法金融、洗钱等违法行为。我司在此特别提示，广大用户如收到国家反诈电话96110，请第一时间告知在线客服，配合平台进行核实，以免造成资金损失，共同营造良好的理财环境。！</p><p><br></p>', // 内容
//   created_at: '2022-03-22 19:20:25', // 创建时间
// }
])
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
    <div
      class="position-relative px-[20px] pb-[30px] pt-[30px] container" :style="{
        backgroundImage: `url(${bg})`,
      }"
    >
      <img class="position-absolute right-[15px] top-[20px] h-[19px] w-[19px]" :src="closeIcon" alt="" @click="close" />
      <div class="flex-col-center">
        <img class="w-[100px]" :src="noticeIcon" alt="" />
        <span class="font- ml-[10px] mt-[10px] text-[30px] font-700 text-black">重要通知</span>
      </div>
      <div v-if="showDialog" class="mt-[10px] text-md font-500 lh-[24px] text-assist1" v-html="showInfo.content">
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
