<script setup lang="ts">
import { useRoute } from 'vue-router'
import { showFailToast, showSuccessToast } from 'vant'
import lineChart from '../../market/lineChart.vue'
import TotalBalance from '../TotalBalance.vue'
import Issues from './Issues.vue'
import tradeBg from '~/assets/images/trade/trade_bg.png'
import { getStorage } from '~/utils/storage'

const route = useRoute()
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
      tab: '动态',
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
    tab: '動的',
  },
  {
    id: 2,
    tab: '極値',
  },
]
function changeTab(tab: any) {
  activeTab.value = tab.id
  showList.value = activeTab.value === 1 ? dynaicWays.value.play_ways : edgeWays.value.play_ways
}

function reset() {
  console.log('rest')
  showList.value.forEach(x => x.value = null)
}

// 确認彈框
const show = ref(false)
const buyList = ref<any[]>([])
const total = ref(0)
function toBuy() {
  buyList.value = showList.value.filter(x => Number(formatToNumber(`${x.value}`)) - roomInfo.min_bet >= 0 && Number(formatToNumber(`${x.value}`)) - roomInfo.max_bet <= 0)
  total.value = buyList.value.reduce((sum: number, item: any) => {
    sum += Number(formatToNumber(item.value))
    return sum
  }, 0)
  show.value = !!buyList.value.length
  if (!show.value)
    showFailToast('金額を入力してください')
}

// 取消
function cancel() {
  show.value = false
}
// const apiParams = computed(() => {
//   return {
//     room_id: id.value,
//     pagesize: 10,
//     page: 1,
//   }
// })

//
const currentIssueId = ref('')
function changeCurrentIssueRow(row: any) {
  currentIssueId.value = row.value.id
}
const loading = ref(false)
async function submit() {
  const bet = buyList.value.reduce((all: any, item: any) => {
    all[item.name] = formatToNumber(item.value)
    return all
  }, {})
  let newBet = {}
  for(let key in bet){
      console.log(activeTab.value)
    if(key === 'ガウド') newBet['高多'] = bet[key]
    if(key === 'ローポリ') newBet['低多'] = bet[key]
    if(key === '高地') newBet['高空'] = bet[key]
    if(key === '低地') newBet['低空'] = bet[key]
    if(key === '高い') newBet['高'] = bet[key]
    if(key === '低い') newBet['低'] = bet[key]
    if(key === '多くの') newBet['多'] = bet[key]
    if(key === 'ヌル') newBet['空'] = bet[key]
  }
  try {
    loading.value = true
    const { code, msg } = await submitBet({
      bet: JSON.stringify(activeTab.value == 1 ? newBet : bet),
      issue_id: currentIssueId.value,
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
  catch (e) {
    console.log(e, '出错了')
  }
  finally {
    loading.value = false
  }
}
// 封單中
const isClosing = ref(false)
function changeStatus(value: boolean) {
  if (!isClosing.value && value)
    showFailToast('表紙に')

  isClosing.value = value
}

// 过滤输入框
function formatter(value: string) {
  const _value = Number(value.replace(/\D/g, '')).toString()
  const res = _value === '0' ? '' : _value
  return formatMoney1(res)
}
onBeforeMount(() => {
  getWays()
})
</script>

<template>
  <div>
    <NavBar :title="title" />
    <div
      class="w-full pt-[60px]" :style="{
        backgroundImage: `url(${tradeBg})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: '90% 100%',
        backgroundPosition: 'center 95px',
      }"
    >
      <div class="nums ml-[15px] mr-[15px]">
        <TotalBalance />
      </div>
      <div class="h-[80px] bg-white">
        <Issues :id="id" @change-status="changeStatus" @change-current-issue-row="changeCurrentIssueRow" />
      </div>
      <div class="bg-white pl-[15px] pr-[15px]">
        <div
          class="w-full" :class="{
            'not-allowed': isClosing,
          }"
        >
          <div class="text-center">
            <div class="text-center">
              <ul class="tabs flex flex-center text-[16px] font-400 text-[#222]">
                <li
                  v-for="tab in tabs" :key="tab.id" :class="{
                    'is-active font-500': tab.id === activeTab,

                  }" class="flex-1 text-center lh-[40px] tab" @click="changeTab(tab)"
                >
                  {{ tab.tab }}
                </li>
              </ul>
              <ul v-if="showList" class="tables room flex flex-wrap pb-[15px] pl-[10px] pr-[10px]">
                <li
                  v-for="(item, index) in showList" :key="item.id" class="mt-[10px] bg-[#F5F5F5]" :class="{
                    'mr-[10px]': index % 2 === 0,
                  }"
                >
                  <div class="flex flex-center font-500 text-[#222]">
                    <div
                      class="label h-[36px] w-[95px] flex-between-center flex-shrink-0 bg-[#e0f1ec] pl-[5px] pr-[5px] lh-[44px]"
                    >
                      <span>{{ item.name }}</span>
                      <span>1:{{ item.rate }}</span>
                    </div>
                    <div
                      class="input" :class="{
                        'is-active': Number(formatToNumber(`${item.value}`)) - roomInfo.min_bet >= 0 && Number(formatToNumber(`${item.value}`)) - roomInfo.max_bet <= 0,
                      }"
                    >
                      <van-field v-model="item.value" :formatter="formatter" class="transparent" type="number" />
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div class="btns mt-[20px] flex flex-between-center text-[16px]">
            <span class="flex-1 text-center lh-[40px]" @click="reset">キャンセル</span>
            <span class="ml-[30px] flex-1 text-center lh-[40px]" @click="toBuy">サブスクリプション</span>
          </div>
        </div>
      </div>
      <div>
        <span class="dot ml-[10px] display-block pl-[15px] line-height-[40px]">市場動向</span>
        <lineChart />
      </div>
    </div>
    <van-dialog
      v-model:show="show" :width="320" :show-cancel-button="false" :show-confirm-button="false"
      title="ご注文内容（オーダーフォームをご確認ください）"
    >
      <div class="w-full table pl-[15px] pr-[15px] text-center text-[14px] lh-[40px]">
        <div class="row header flex flex-center">
          <span class="flex-1">オプション</span>
          <span class="flex-1">レバレッジ比率</span>
          <span class="flex-1">額</span>
        </div>
        <div class="body w-full">
          <div v-for="item in buyList" :key="item.id" class="row flex flex-center">
            <span class="flex-1">{{ item.name }}</span>
            <span class="flex-1 text-[#f93]">1:{{ item.rate }}</span>
            <span class="flex-1">{{ item.value }}</span>
          </div>
          <div class="text-right text-[12px]">
            <span>一時金：</span>
            <span class="text-[#f93]">{{ formatMoney1(total.toFixed(2)) }}</span>
          </div>
        </div>
        <div class="btns mb-[15px] mt-[15px] w-full flex flex-center lh-[40px]">
          <span class="flex-1" @click="cancel">キャンセル</span>
          <!-- <div class="ml-[10px] flex-1 !w-[130px]">
            <van-button color="#269E89" round class="w-100 bg-[#269E89] text-white" type="primary" :loading="loading"
              loading-text="确定" @click="submit">
              确定
            </van-button>
          </div> -->
          <span class="ml-[10px] flex-center flex-1 bg-[#269E89] text-white" @click="submit">
            <van-loading v-if="loading" color="#fff" />
            <span>もちろん</span>
          </span>
        </div>
      </div>
    </van-dialog>
  </div>
</template>

<style lang="scss" scoped>
.tab.is-active {
  position: relative;

  &:after {
    content: '';
    position: absolute;
    width: 20px;
    border-radius: 3px;
    height: 4px;
    left: 50%;
    bottom: 2px;
    background-color: #000;
    transform: translateX(-50%);
  }
}

.tables {
  padding: 0;
  width: 100%;
  margin: 0;
  display: flex;
  justify-content: space-between;
  box-shadow: 0 2px 6px 0 rgba(0, 0, 0, .1);
  font-size: 13px;

  li{
    width: 49.5%;
    margin-right: 2px;
  }
  li:nth-child(2n){
    margin-right: 0!important;
  }

  .input {
    background-color: #f5f5f5;

    &.is-active {
      background-color: rgba(224, 241, 236, 0.8);

    }
  }
  .transparent.van-cell{
    padding-left: 4px;
    padding-right: 0;
    //text-indent: 4px;
  }

  .label {
    border-radius: 5px;

  }
}

.btns {
  span {
    border-radius: 20px;
    box-shadow: inset 0 0 4px 2.5px #269e89;

    &:hover {
      background: #269e89;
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

.tabs {
  border-radius: 10px 10px 0 0;
  background-color: #c6eae1;
}
</style>
