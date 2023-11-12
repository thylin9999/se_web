<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import QrcodeVue from 'qrcode.vue'
import copy from 'copy-to-clipboard'
import icon_number_card from '~/assets/images/icons/icon_number_card.png'
import card_active from '~/assets/images/user/card_active.png'

const amountList = [
  '500',
  '5000',
  '10000',
  '20000',
  '50000',
  '100000',
  '200000',
  '500000',
]
const usdtList = ['TRC20', 'ERC20']
const user = useUserStore()
const common = useCommonStore()
// 替换common.config.depost_min
// const depositMinVal = common.config.depost_min
const depositMinVal = '50'
const router = useRouter()
const state = reactive({
  currentAmount: '',
  currentUsdt: 'TRC20',
  money: '',
  formatMoney: '',
  isNext: false,
  ustd_link: common.config.usdt_trc20,
})
function handleUstd(val: string) {
  state.currentUsdt = val
  state.ustd_link = val === 'TRC20' ? common.config.usdt_trc20 : common.config.usdt_erc
}
function handleAmount(val: string) {
  state.currentAmount = val
  state.money = val
  state.formatMoney = formatMoney1(val)
}
function toPage(path: string) {
  router.push(path)
}
async function onSubmit() {
  const res = await userRecharge({
    name: user.userInfo.real_name,
    money: state.money,
    style: 2,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    toPage('/my/rechargeRecord')
  }
}

function toNext() {
  if (!state.money) {
    showFailToast('チャージ金額を入力してください')
    return
  }

  if (!isPositiveInteger.test(state.money)) {
    showFailToast('正の整数を入力してください')
  }
  else if (
    !(
      +depositMinVal <= +state.money
      && +state.money <= +common.config.depost_max
      && +state.money > 0
    )
  ) {
    showFailToast(
      `単一の入金範囲：${depositMinVal} - ${common.config.depost_max}`,
    )
  }
  else {
    state.isNext = true
  }
}
function handleCopy(val: string) {
  copy(val)
  showSuccessToast('正常にコピーされました')
}

function formatter(value: string) {
  return formatMoney1(value)
}
</script>

<template>
  <div class="h-full w-full bg-white">
    <NavBar title="デジタル通貨預金" />
    <van-form @submit="onSubmit">
      <div v-if="!state.isNext" class="w-full p-[20px]">
        <h2 class="mb-[15px] text-md">
          仮想通貨プロトコル
        </h2>

        <div class="flex-between-center border-b-solid border-light pb-[20px]">
          <div
            v-for="(item, index) in usdtList" :key="index"
            class="relative h-[78px] w-[162px] flex-center border-[1px] border-[#333] rounded-[8px] border-solid"
            @click="handleUstd(item)"
          >
            <img :src="icon_number_card" class="w-[56px]" alt="" />
            <div class="ml-[6px]">
              <p class="mb-[4px]">
                USDT
              </p>
              <p>{{ item }}</p>
            </div>
            <img v-if="state.currentUsdt === item" :src="card_active" class="absolute bottom-0 right-0 w-[24px]" alt="" />
          </div>
        </div>
        <div class="flex-start-center-warp py-[20px]">
          <div
            v-for="(item, index) in amountList" :key="index" class="mb-[14px] w-[25%] flex-center"
            @click="handleAmount(item)"
          >
            <div
              class="h-[30px] w-[72px] flex-center rounded-[8px] shadow-base" :class="state.currentAmount === item && 'bg-primary text-white'
              "
            >
              {{ formatMoney1(`${item}`) }}
            </div>
          </div>
        </div>
        <van-field
          v-model="state.formatMoney" :formatter="formatter" format-trigger="onChange" name="money" label="存入金额"
          placeholder="入金額を入力してください" :rules="[
            { required: true, message: '入金額を入力してください' },
            {
              validator: (value) => {
                const val = formatToNumber(value)
                return isPositiveNumber.test(val)
              },
              message: '正の整数を入力してください',
            },
            {
              validator: (value) => {
                const val = formatToNumber(value)
                return (
                  +depositMinVal <= +val
                  && +val <= +common.config.depost_max
                  && +val > 0
                );
              },
              message: `単一の入金範囲：${formatMoney1(depositMinVal)} - ${formatMoney1(common.config.depost_max)}`,
            },
          ]" @update:model-value="(value: any) => {
            state.money = value.replace(/\D/g, '')
          }"
        />
        <div v-if="state.money" class="my-[14px] w-full text-assist5">
          <p class="mb-[4px]">
            預金：
            <span>{{ formatMoney1(state.money) }}USDT ≈ </span>
            <span class="text-[#333]">{{
              formatAmount(`${(
                Number(state.money) * Number(common.config.usdt_rate)
              ).toFixed(4)}`, 4)
            }}JPY</span>
          </p>
          <p>参考為替レートは、1USDT ≈ {{ `${common.config.usdt_rate}` }}JPY</p>
        </div>
        <div class="mt-[30px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block type="primary" @click="toNext">
              次のステップ
            </van-button>
          </div>
        </div>

        <div class="mt-[30px] flex-center text-sm">
          <span>「次へ」をクリックしてアドレスウォレットを取得します。入金時に問題が発生した場合は、お問い合わせください。</span>
          <a :href="common.config.kefu_link" class="font-600 text-[#333] decoration-underline">オンラインサービス</a>。
        </div>
      </div>
      <div v-else class="w-full px-[15px] py-[20px]">
        <p class="mb-[4px] text-[15px]">
          USDTウォレットアドレス
        </p>
        <p class="mt-[5px] text-[12px]">
          以下のウォレットアドレスを生成し、QRコードをスキャンするか、<span class="] text-[#269189]">"コピー"</span>
        </p>
        <div class="mt-[40px] flex-between-center">
          <QrcodeVue :value="state.ustd_link" level="H" class="!h-[130px] !w-[130px]" />
          <div class="w-[180px] flex-col-center">
            <div class="break-all bg-assist9 p-[10px]">
              {{ state.ustd_link }}
            </div>
            <div
              class="mt-[20px] rounded-[4px] bg-[#FFE6E6] px-[18px] py-[7px] text-[14px] text-[#333]"
              @click="handleCopy(state.ustd_link)"
            >
              コピー
            </div>
          </div>
        </div>
        <div class="mb-[20px] mt-[60px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block type="primary" native-type="submit">
              支払いを完了して注文を送信してください
            </van-button>
          </div>
        </div>
        <div class="w-full lh-[19px]">
          <div class="w-full rounded-[8px] bg-white p-[20px] shadow-base">
            <div class="mb-[14px] flex-start-center">
              <p>預金：</p>
              <span>{{ state.money }}USDT</span>
              <span class="mx-[4px]">≈</span>
              <span class="text-[#269189]">{{
                `${(
                  Number(state.money) * Number(common.config.usdt_rate)
                ).toFixed(2)}`
              }}</span>
            </div>
            <div class="mb-[14px] flex-start-center">
              <p>実際の金額：</p>
              <span class="text-[#269189]">{{
                `${(
                  Number(state.money) * Number(common.config.usdt_rate)
                ).toFixed(2)}`
              }}</span>
            </div>
            <p class="text-[#269189]">
              取引所では手数料がかかる場合があります 取引所では手数料がかかる場合があります 取引所では手数料がかかる場合があります
              <span class="text-[#333]">1USDT ≈ {{ `${common.config.usdt_rate}` }}JPY</span>
            </p>
          </div>
        </div>
        <div class="mt-[20px] flex-center text-sm">
          入金に問題がありますか? お問い合わせください
          <a
            :href="common.config.kefu_link" target="_blank" rel="noopener noreferrer"
            class="font-600 text-[#333] decoration-underline"
          >オンラインサービス</a>
        </div>
      </div>
    </van-form>
  </div>
</template>

<style scoped lang="scss">
:deep() {
  .van-cell {
    padding: 16px 0px;
    border-bottom: 1px solid #ebedf0;
  }

  .van-cell:after {
    border: none;
  }

  .van-field__label {
    width: auto;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
