<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'

const amountList = [500, 5000, 10000, 20000, 50000, 100000, 200000, 500000]
const { toNewWindow } = useNewWindow()
const common = useCommonStore()
const user = useUserStore()
const router = useRouter()
const state = reactive({
  money: '',
  formatMoney: '',
  name: '',
  isNext: false,
})
function handleAmount(val: string) {
  state.formatMoney = val
}
function toNext() {
  state.money = formatToNumber(state.formatMoney)
  if (!state.name) {
    showFailToast('入金者名を入力してください')
    return
  }
  if (!state.money) {
    showFailToast('入金額を入力してください')
    return
  }

  if (!isPositiveInteger.test(state.money)) {
    showFailToast('正の整数を入力してください')
  }
  else if (
    !(
      +common.config.depost_min <= +state.money
      && +state.money <= +common.config.depost_max
      && +state.money > 0
    )
  ) {
    showFailToast(
      `一回の入金範囲：${common.config.depost_min} - ${common.config.depost_max}`,
    )
  }
  else {
    state.isNext = true
  }
}

function toPage(path: string) {
    //router.push(path)  内嵌客服页面暂停使用
    toNewWindow(common.config.kefu_link)    // 改为外链
}
async function onSubmit() {
  const res = await userRecharge({
    name: state.name,
    money: state.money,
    style: 1,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    // toPage('/my/rechargeRecord')
    await router.push({path:"/my/rechargeRecord"})
  }
}

function formatter(value: string) {
  return formatMoney1(value)
}
</script>

<template>
  <div class="h-full w-full bg-white">
    <NavBar title="銀行入金" />
    <div class="w-full p-[20px]">
      <h2 v-if="!state.isNext" class="mb-[10px] text-md">
        入金額
      </h2>
      <van-form @submit="onSubmit">
        <template v-if="!state.isNext">
          <van-field
            v-model="state.formatMoney" :formatter="formatter" format-trigger="onChange" class="app-money"
            name="money" label="￥" placeholder="入金額を入力してください" :rules="[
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
                    +common.config.depost_min <= +val
                    && +val <= +common.config.depost_max
                    && +val > 0
                  )
                },
                message: `一回の入金範囲：${formatMoney1(common.config.depost_min)} - ${formatMoney1(common.config.depost_max)}`,
              }]"
          />
          <div class="mt-[10px] w-full flex-start-center py-[10px] text-sm">
            <span class="text-assist7">一回の入金限度額：</span>
            <span class="text-[#222]">{{ formatMoney1(common.config.depost_min) }} - {{
                formatMoney1(common.config.depost_max) }}￥
            </span>
          </div>
          <h2 class="my-[20px] text-md">
            金額を選択
          </h2>
          <div class="flex-start-center-warp">
            <div
              v-for="(item, index) in amountList" :key="index" class="mb-[14px] w-[25%] flex-center"
              @click="handleAmount(item)"
            >
              <div class="h-[30px] w-[72px] flex-center rounded-[8px] shadow-base">
                {{ formatMoney1(`${item}`) }}
              </div>
            </div>
          </div>
          <div class="mt-[10px] w-full border-b-solid border-light">
            <van-field
              v-model="state.name" name="name" label="入金者名" placeholder="入金者名を入力してください"
              :rules="[{ required: true, message: '入金者名を入力してください' }]"
            />
          </div>

          <div class="mt-[30px] w-full flex-center">
            <div class="w-[300px]">
              <van-button round block class="!text-[15px]" color="#FF5500" @click="toNext">
                今すぐ送信
              </van-button>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="">
            <div @click="toPage('/customer')">
              <van-field
                name="card_name" label="受取銀行" required placeholder="受取銀行情報をオンラインカスタマーサービスにお問い合わせください"
                :rules="[{ message: '受取銀行を入力してください' }]"
              />
              <van-field
                name="card_name" label="受取人名" required placeholder="受取人情報をオンラインカスタマーサービスにお問い合わせください"
                :rules="[{ message: '受取人名を入力してください' }]"
              />
              <van-field
                name="card_name" label="受取口座番号" required placeholder="受取口座情報をオンラインカスタマーサービスにお問い合わせください"
                :rules="[{ message: '受取口座番号を入力してください' }]"
              />
              <van-field
                name="card_name" label="口座開設支店" required placeholder="口座開設支店情報をオンラインカスタマーサービスにお問い合わせください"
                :rules="[{ message: '口座開設支店を入力してください' }]"
              />
            </div>
            <div class="text-[15px] lh-[50px] text-assist3">
              <p>入金者情報</p>
              <div>
                <span class="mr-[14px] display-inline-block w-[75px]">入金額</span>
                <span>{{ state.money }}</span>
              </div>
              <div>
                <span class="mr-[14px] display-inline-block w-[75px]">入金者名</span>
                <span>{{ state.name }}</span>
              </div>
            </div>
            <div class="mt-[30px] w-full flex-center">
              <div class="w-[300px]">
                <van-button round block class="!text-[15px]" color="#FF5500" native-type="submit">
                  お支払いを完了したら、注文を送信してください
                </van-button>
              </div>
            </div>
          </div>
        </template>
      </van-form>
      <div class="light-[22px] mt-[40px] w-full lh-[22px] text-assist8">
        <p>注意事項</p>
        <p class="">
          <span class="text-[#222]">お支払いが即時に確認されるように、</span>
          <span>以下の事項に注意してください</span>
        </p>
        <p class="">
          1. 企業の入金口座は不定期に変更されます。お支払いの前に口座情報を確認し、不要なトラブルを避けてください。
        </p>
        <p class="">
          2. 送金が完了したら、オンラインカスタマーサービスにお問い合わせいただき、ユーザー名を提供し、入金確認をお願いいたします。
        </p>
        <p class="">
          3. 入金の予定日時を正確に記入してください。
        </p>
        <p class="">
          4. 小数点以下の金額（たとえば1000.32など）を入金しないでください。財務部門が確認しやすくするため、整数の金額を入金してください。
        </p>
        <p class="">
          5. 送金が完了したら、証拠を保管して確認できるようにしてください。
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep() {
  .van-cell {
    padding: 16px 0px;
  }

  .van-field__label {
    width: auto;
  }

  .app-money {
    .van-field__label {
      label {
        font-weight: 500;
        font-size: 18px;
        color: #222;
      }
    }

    .van-field__value {
      input {
        font-size: 18px;
        font-weight: 500;
        color: #222;
      }

      input::placeholder {
        font-size: 14px;
      }
    }
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
