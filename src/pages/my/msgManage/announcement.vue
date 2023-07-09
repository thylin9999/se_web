<script setup>
import msgPng from '~/assets/images/icons/message_icon_post.png'

const state = reactive({
  loading: false,
  finished: false,
  page: 1,
  limit: 10,
  list: [],
})

function handleLoadPage() {
  state.page = state.page + 1
  fetchData()
}
async function fetchData() {
  state.loading = true
  try {
    const { code, data } = await getAnnouncement({
      page: state.page,
      pagesize: state.limit,
    })
    if (code === 200) {
      state.list = [...state.list, ...data.items]
      if (data.items?.length === 0)
        state.finished = true
    }
  }
  catch (e) {
    console.log('出错了', e)
  }
  finally {
    state.loading = false
  }
}
onBeforeMount(() => {
  fetchData()
})
</script>

<template>
  <div class="w-full px-[10px]">
    <van-list v-model:loading="state.loading" :finished="state.finished" @load="handleLoadPage">
      <div
        v-for="item in state.list"
        :key="item.id"
        class="mt-[10px] flex py-[8px] pl-[10px] pr-[15px]"
      >
        <img class="h-[46px] w-[46px]" :src="msgPng" alt="" />
        <div class="ml-[10px] bg-white p-[10px] text-base font-400 lh-[20px] text-assist1">
          {{ item.content }}
        </div>
      </div>
    </van-list>
    <NotData v-if="!state.list.length && !state.loading && state.finished" />
  </div>
</template>

<style lang="scss" scoped>

</style>
