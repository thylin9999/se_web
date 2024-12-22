<script lang="ts" setup>
const props = defineProps({
  id: {
    type: String,
  },
})

const emit = defineEmits(['changeStatus'])
const apiParams = computed(() => {
  return {
    room_id: props.id,
    pagesize: 10,
    page: 1,
  }
})
// 倒計時
const serverTime = ref(0)

const list = ref([])
const firtRow = ref({})
const leftTime = ref(0)
let timer: any = null
function startInterval() {
  emit('changeStatus', false)
  clearInterval(timer)
  timer = setInterval(() => {
    leftTime.value--
    if (leftTime.value <= 5) {
      emit('changeStatus', true)
      if (leftTime.value <= 0) {
        clearInterval(timer)
        // 更新列表
        fetchData()
      }
    }
  }, 1000)
}
// 獲取issues
async function fetchData() {
  const { code, data } = await getIssues(apiParams.value)
  if (code === 200 && data.data.length) {
    firtRow.value = data.data[0]
    list.value = data.data.slice(1).reduce((all, item) => {
      const nums = item.result.split(',')
      const res = nums.reduce((sum, num) => {
        sum += num * 1
        return sum
      }, 0)
      all.push({
        ...item,
        nums: item.result.split(','),
        sum: res,
      })
      return all
    }, [])
    serverTime.value = data.server_time
    leftTime.value = firtRow.value.end_time - serverTime.value
    startInterval()
  }
}
// 收齊和放下
const isExpand = ref(false)
function toggle() {
  isExpand.value = !isExpand.value
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div>
    <div>
      <div class="header flex flex-between-center bg-[#FFF8F3] pb-[10px] pl-[10px] pr-[10px] pt-[10px]">
        <span class="text-[#999]">當前輪數：<span class="text-[16px] text-[#333]">{{ firtRow.number }}</span>
        </span>
        <div class="flex-center">
          <!--          <img class="w-[20px]" :src="pClock" alt="" /> -->
          <span class="text-[#999]">時間</span>
          <span class="ml-[5px] text-[16px] text-[#333] text-dzPrimary">{{ leftTime }}s</span>
        </div>
      </div>
      <div
        class="rows position-relative bg-white" :class="{
          'is-expand': isExpand,
        }"
      >
        <div v-for="item in list" :key="item.id" class="flex flex-between-center pl-[10px] pr-[15px] pt-[16px] text-dzPrimary">
          <div class="text-[#999]">
            <span>輪數：{{ item.number }}</span>
          </div>
          <div class="flex flex-center pl-[10px] pr-[10px]">
            <div class="result flex flex-start-center">
              <div
                v-for="(num, index) in item.nums" :key="index"
                class="flex flex-center pb-[10px] pt-[10px] text-center lh-[20px]"
              >
                <span class="circle display-block bg-[#F5F5F5] text-[#999]">{{ num }}</span>
                <span v-if="index !== item.nums.length - 1" class="pl-[5px] pr-[5px] text-[#996600]">+</span>
              </div>
              <div class="ml-[5px] flex flex-center text-center">
                <span>=</span>
                <span
                  class="circle sum font-seimbold ml-[5px] display-block w-[30px] bg-[#999] text-[14px] lh-[20px] text-white"
                >{{
                  item.sum }}</span>
              </div>
            </div>
            <span class="ml-[10px] text-[#EAC286]">{{ item.play_way.substr(-2) }}</span>
          </div>
        </div>
        <span class="position-absolute right-[5px] top-[12px]" @click="toggle">
          <van-icon name="arrow-down" />
        </span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.header {
  //background-image: linear-gradient(180deg, #F0E3C8 0%, #F0E3C8 100%);
    background-color: #fff;
  color: #996600;
}
.rows {
  z-index: 100;
  max-height: 70px;
  overflow: hidden;
  transition: .3s ease;

  .circle {
    border-radius: 50%;
    width: 20px;
    height: 20px;
  }

  &.is-expand {
    max-height: 400px;
  }
}
</style>
