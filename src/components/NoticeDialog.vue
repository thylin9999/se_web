<script setup>
// import bg from '~/assets/images/home/bg.jpg'
import bg from '~/assets/images/home/dialog-top.png'
import know from '~/assets/images/home/know.png'

const list = ref([])
const commonStore = useCommonStore()
const show = ref(false)
watch(() => commonStore.$state.showAnnounceDialog,
  () => {
    // console.log(commonStore.$state.showAnnounceDialog, 'commonStore.$state.showAnnounceDialog')
    show.value = commonStore.$state.showAnnounceDialog
    console.log(show.value)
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
  <van-dialog v-model:show="showDialog" width="70%" class="notice-dialog" :show-confirm-button="false">
    <div
      class="no-repeat position-relative px-[20px] container" :style="{
        backgroundImage: `url(${bg})`,
      }"
    >
      <!--      <img class="position-absolute right-[15px] top-[20px] h-[19px] w-[19px]" :src="closeIcon" alt="" @click="close" /> -->
      <div class="ready flex-col-center">
        <div class="absolute left-20px top-30px text-[24px] font-bold text-[#fff]">
          重要通知
        </div>
        <!--        <img class=" w-[100px]" :src="noticeIcon" alt="" /> -->
        <div class="h-[140px]"></div>
        <!--        <span class="ml-[10px] font-500 text-[20px] text-black">重要通知</span> -->
      </div>
      <div v-if="showDialog && showInfo" class="text-md font-400 lh-[18px]" v-html="showInfo.content">
      </div>
      <div class="flex justify-center py-[10px]">
        <img class="h-[40px]" :src="know" alt="" @click="close" />
      </div>
    </div>
  </van-dialog>
</template>

<style lang="scss" scoped>
.container {
  border-radius: 9px;
  background-position: center;
  background-size: 100% 100%;
}
</style>
