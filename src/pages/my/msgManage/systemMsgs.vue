<script setup>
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
    const { code, data } = await getSystemMsgs({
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
        class="mt-[10px] bg-white py-[8px] pl-[10px] pr-[15px]"
      >
        <div class="header flex-between-center py-[10px] lh-[25px] text-assist1">
          <p class="text-md font-500">
            {{ item.title }}
          </p>
          <span class="text-sm text-[#afafaf]">{{ item.created_at }}</span>
        </div>
        <div class="text-[14px] font-400 lh-[22px] text-assist1">
          {{ item.content }}
        </div>
      </div>
    </van-list>
    <NotData v-if="!state.list.length && !state.loading && state.finished" />
  </div>
</template>

<style lang="scss" scoped>

</style>
