<script setup lang="ts">
import bg from '~/assets/images/home/dialog-top.png'
import know from '~/assets/images/home/know.png'

const { t } = useI18n()
const list = ref<any[]>([])
const commonStore = useCommonStore()
const show = ref(false)

watch(
  () => commonStore.$state.showAnnounceDialog,
  () => {
    show.value = commonStore.$state.showAnnounceDialog
  },
  {
    immediate: true,
    deep: true,
  },
)

const showDialog = computed(() => {
  return list.value.length > 0 && !!show.value
})

const showInfo = computed(() => {
  return showDialog.value ? list.value[0] : {}
})

async function fetchData() {
  try {
    const { data, code } = await getAppAdvertizement()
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
      <div class="ready flex-col-center">
        <div class="absolute left-20px top-30px text-[24px] font-bold text-[#fff]">
          {{ t('home.importantNotice') }}
        </div>
        <div class="h-[140px]"></div>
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
