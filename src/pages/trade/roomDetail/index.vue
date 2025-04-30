<script setup lang="ts">
import { useRoute } from 'vue-router'
import { showFailToast, showSuccessToast } from 'vant'
import lineChart from '../../market/lineChart.vue'
import TotalBalance from '../TotalBalance.vue'
import Issues from './Issues.vue'
import { getStorage } from '~/utils/storage'
import back from '~/assets/images/home/arrow-right.png'

const route = useRoute()
const router = useRouter()
const title = computed(() => route.query.label)
const id = computed(() => route.query.id)
const ways = ref([])
async function getWays() {
  const { code, data } = await getPlayWays({ room_id: id.value })
  if (code === 200) {
    ways.value = data.data.reduce((all, item) => {
      const play_ways = item.play_ways.reduce((ways, way) => {
        ways.push({
          ...way,
          value: null,
        })
        return ways
      }, [])
      all.push({
        ...item,
        play_ways,
      })
      return all
    }, [])
    changeTab({
      id: 1,
      tab: '動態',
    })
  }
}
// room信息
interface IRoomInfo {
  id: number
  min_bet: number
  max_bet: number
  title: string
}
const roomInfo = getStorage('room') as IRoomInfo
// tabs
const activeTab = ref(1)

const dynaicWays = computed(() => ways.value[0])
const edgeWays = computed(() => ways.value[1])
const showList = ref<any[]>([])
const tabs = [
  {
    id: 1,
    tab: '動態',
  },
  {
    id: 2,
    tab: '極值',
  },
]
function changeTab(tab) {
  activeTab.value = tab.id
  showList.value = activeTab.value === 1 ? dynaicWays.value.play_ways : edgeWays.value.play_ways
}

const goBack = function () {
  router.go(-1)
}

function reset() {
  showList.value.forEach(x => x.value = null)
}

// 確認彈框
const show = ref(false)
const buyList = ref<any[]>([])
const total = ref(0)
function toBuy() {
  buyList.value = showList.value.filter(x => x.value - roomInfo.min_bet >= 0 && x.value - roomInfo.max_bet <= 0)
  total.value = buyList.value.reduce((sum: number, item: any) => {
    sum += item.value * 1
    return sum
  }, 0)
  show.value = !!buyList.value.length
  if (!show.value)
    showFailToast('請輸入金額')
}

// 取消
function cancel() {
  show.value = false
}
const apiParams = computed(() => {
  return {
    room_id: id.value,
    pagesize: 10,
    page: 1,
  }
})
async function submit() {
  const { code, data: issueData } = await getIssues(apiParams.value)
  if (code === 200) {
    const firtRow = issueData.data[0]
    const bet = buyList.value.reduce((all: any, item: any) => {
      all[item.name] = item.value
      return all
    }, {})
    const { code, msg } = await submitBet({
      bet: JSON.stringify(bet),
      issue_id: firtRow.id,
    })
    if (code === 200) {
      cancel()
      showList.value.forEach(x => x.value = null)
      showSuccessToast(msg)
    }
    else {
      showFailToast(msg)
    }
  }
}
// 封單中
const isClosing = ref(false)
function changeStatus(value: boolean) {
  if (!isClosing.value && value)
    showFailToast('封單中')

  isClosing.value = value
}

// 过滤输入框
function formatter(value) {
  const _value = Number(value.replace(/\D/g, '')).toString()
  return _value === '0' ? '' : _value
}
onBeforeMount(() => {
  getWays()
})
</script>

<template>
  <div>
    <!--    <NavBar :bg="'main-bg'" :title="title" /> -->
    <div class="h-[48px] flex items-center justify-between">
      <div class="w-[30%]">
        <img :src="back" alt="" class="ml-[18px] w-[10px]" @click="goBack" />
      </div>
      <div class="flex-1 text-center text-lg text-[#000]">
        {{ title }}
      </div>
      <div class="w-[30%]"></div>
    </div>
    <div class="relative h-[110px] trade-bg">
      <div class="nums absolute top-[30px] mx-[15px] w-[92%] rounded-5">
        <TotalBalance :noimg="true" />
      </div>
    </div>

    <div
      class="w-full bg-[#FAFAFA] pt-[10px]"
    >
      <div class="m-auto h-[100px] w-[92%] pt-[0px]">
        <Issues :id="id" @change-status="changeStatus" />
      </div>
      <div class="bg-[#fff] px-[15px]">
        <div
          class="w-full" :class="{
            'not-allowed': isClosing,
          }"
        >
          <div class="text-center">
            <div class="text-center">
              <ul class="tabs flex flex-center">
                <li
                  v-for="tab in tabs" :key="tab.id" :class="{
                    'is-active': tab.id === activeTab,
                  }" class="flex-1 text-center lh-[40px] text-[#333] tab" @click="changeTab(tab)"
                >
                  {{ tab.tab }}
                </li>
              </ul>
              <ul v-if="showList" class="tables flex flex-wrap pb-[15px] pl-[10px] pr-[10px]">
                <li
                  v-for="(item, index) in showList" :key="item.id" class="mt-[10px] w-[155px]" :class="{
                    'mr-[10px]': index % 2 === 0,
                  }"
                >
                  <div class="flex flex-center">
                    <div
                      class="label h-[44px] w-[80px] flex-between-center flex-shrink-0 pl-[5px] pr-[5px] font-500 lh-[44px]"
                      :class="['bg-[#0099E6]', 'bg-[#0099E6]', 'bg-[#0099E6]', 'bg-[#0099E6]'][index % 3]"
                    >
                      <span class="text-[#FFF]">{{ item.name }}</span>
                      <span class="text-[#FFF]">1:{{ item.rate }}</span>
                    </div>
                    <div
                      class="input bg-[#F5F5F5]" :class="{
                        'is-active': item.value - roomInfo.min_bet >= 0 && item.value - roomInfo.max_bet <= 0,
                      }"
                    >
                      <van-field v-model="item.value" :formatter="formatter" class="transparent" type="number" />
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div class="btns mt-[20px] flex flex-between-center">
            <span class="flex-1 text-center lh-[40px] text-[#0099E6]" @click="reset">撤銷</span>
            <span class="active ml-[30px] flex-1 text-center lh-[40px]" @click="toBuy">認購</span>
          </div>
        </div>
      </div>
      <div>
        <span class="dot ml-[10px] display-block pl-[15px] line-height-[40px]">市場動態</span>
        <lineChart />
      </div>
    </div>
    <van-dialog
      v-model:show="show" :width="320" :show-cancel-button="false" :show-confirm-button="false"
      title="訂購明細(請確認認購單)"
    >
      <div class="w-full table pl-[15px] pr-[15px] text-center text-[14px] lh-[40px]">
        <div class="row header flex flex-center">
          <span class="flex-1">選項</span>
          <span class="flex-1">槓桿倍率</span>
          <span class="flex-1">金額</span>
        </div>
        <div class="body w-full">
          <div v-for="item in buyList" :key="item.id" class="row flex flex-center">
            <span class="flex-1">{{ item.name }}</span>
            <span class="flex-1 text-[#f93]">1:{{ item.rate }}</span>
            <span class="flex-1">{{ (item.value * 1).toFixed(2) }}</span>
          </div>
          <div class="text-right text-[12px]">
            <span>總金額：</span>
            <span class="text-[#f93]">{{ total.toFixed(2) }}</span>
          </div>
        </div>
        <div class="btns mb-[15px] mt-[15px] w-full flex flex-center lh-[40px]">
          <span class="flex-1" @click="cancel">取消</span>
          <span class="ml-[10px] flex-1 bg-primary text-white" @click="submit">確定</span>
        </div>
      </div>
    </van-dialog>
  </div>
</template>

<style lang="scss" scoped>
.nums {
    background: url("../../../assets/images/home/top_bg.png") no-repeat;
    background-size: 100% auto;
}
.tab.is-active {
  position: relative;
    color: #fff;
    //background: url("../../../../src/assets/images/trade/title_bg.png") no-repeat;
    background-color: #0099E6;
    border-radius: 10px;
    background-size: 100% 100%;
}

.tables {
  box-shadow: 0 2px 6px 0 rgba(0, 0, 0, .1);

  .input {

    &.is-active {
      background-color: rgba(240, 233, 237, 0.8);

    }
  }

  .label {
    border-radius: 5px;

  }
}

.btns {
  span {
    border-radius: 20px;
    border: 1px solid #0099E6;

    &.active {
      background: #0099E6;
      color: #fff;
    }
  }
}

.header {
  border-bottom: 1px solid #eee;
}

.not-allowed {
  pointer-events: none;
  cursor: not-allowed;
  opacity: 0.6;
}

.body {
  .row {
    border-bottom: 1px solid #eee;
  }
}

.trade-bg{
  background: url("../../../assets/images/user/user-bg.png");
  background-size: 100% 100%;
}
</style>
