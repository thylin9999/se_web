<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import { formatMoney1, formatToNumber } from '~/utils/tools'

const amountList = ['500', '5000', '10000', '20000', '50000', '100000', '200000', '500000']
const common = useCommonStore()
const { toNewWindow } = useNewWindow()

const router = useRouter()
const state = reactive({
  currentAmount: '',
  money: '',
  name: '',
  isNext: false,
})
function handleAmount(val: string) {
  state.currentAmount = val
  state.money = formatToNumber(val)
}
function toNext() {
  state.money = formatToNumber(state.money)
  if (!state.name) {
    showFailToast('请输入存款人姓名')
    return
  }
  if (!state.money) {
    showFailToast('请输入充值金额')
    return
  }

  if (!isPositiveInteger.test(state.money)) {
    showFailToast('请输入正整数')
  }
  else if (
    !(
      +common.config.depost_min <= +state.money
      && +state.money <= +common.config.depost_max
      && +state.money > 0
    )
  ) {
    showFailToast(
      `单笔存入范围：${common.config.depost_min} - ${common.config.depost_max}`,
    )
  }
  else {
    state.isNext = true
  }
}

function toPage(path: string) {
  // router.push(path)  内嵌客服页面暂停使用
  toNewWindow(common.config.kefu_link) // 改为外链
}
async function onSubmit() {
  const res = await userRecharge({
    name: state.name,
    money: state.money,
    style: 3,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    // toPage('/my/rechargeRecord')
    await router.push({ path: '/my/rechargeRecord' })
  }
}

function formatter(value: string) {
  return formatMoney1(value)
}
</script>

<template>
  <div class="h-full w-full bg-white">
    <NavBar title="香港卡存入" />
    <div class="w-full p-[20px]">
      <h2 v-if="!state.isNext" class="mb-[10px] text-md">
        存款金額
      </h2>
      <van-form @submit="onSubmit">
        <template v-if="!state.isNext">
          <van-field
            v-model="state.money" :formatter="formatter" format-trigger="onChange" class="app-money"
            name="money" label="" placeholder="请输入存款金额" :rules="[
              { required: true, message: '请输入存款金额' },
              {
                validator: (value) => {
                  const val = formatToNumber(value)
                  return isPositiveNumber.test(val)
                },
                message: '请输入正整数',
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
                message: `单笔存入范围：${formatMoney1(common.config.depost_min)} - ${formatMoney1(common.config.depost_max)}`,
              }]"
            @update:model-value="(value:any) => {
              state.currentAmount = value.replace(/\D/g, '')
            }"
          />
          <div class="mt-[10px] w-full flex-start-center py-[10px] text-sm">
            <span class="text-assist7">单笔存款限额：</span>
            <span class="text-[#222]">{{ formatMoney1(common.config.depost_min) }} - {{
              formatMoney1(common.config.depost_max) }}
            </span>
          </div>
          <h2 class="my-[20px] text-md">
            选择金额
          </h2>
          <div class="flex-start-center-warp">
            <div
              v-for="(item, index) in amountList" :key="index" class="mb-[14px] w-[25%] flex-center"
              @click="handleAmount(`${item}`)"
            >
              <div
                class="h-[30px] w-[72px] flex-center rounded-[8px] shadow-base"
                :class="
                  state.currentAmount === item && 'bg-[#FFE4E4] text-assist3'
                "
              >
                {{ formatMoney1(`${item}`) }}
              </div>
            </div>
          </div>
          <div class="mt-[10px] w-full border-b-solid border-light">
            <van-field
              v-model="state.name" name="name" label="存款人姓名" placeholder="请填写存款人姓名"
              :rules="[{ required: true, message: '请填写存款人姓名' }]"
            />
          </div>

          <div class="mt-[30px] w-full flex-center">
            <div class="w-[300px]">
              <van-button color="#ff5500" native-type="submit" round block @click="toNext">
                提交
              </van-button>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="">
            <div @click="toPage('/customer')">
              <van-field
                name="card_name" label="收款银行" required placeholder="请联系在线客服获取收款银行"
                :rules="[{ message: '请输入收款银行' }]"
              />
              <van-field
                name="card_name" label="收款户名" required placeholder="请联系在线客服获取收款户名"
                :rules="[{ message: '请输入收款户名' }]"
              />
              <van-field
                name="card_name" label="收款账号" required placeholder="请联系在线客服获取收款账号"
                :rules="[{ message: '请输入收款账号' }]"
              />
              <!--              <van-field -->
              <!--                name="card_name" label="開戶支行" required placeholder="請聯繫在線客服獲取開戶支行" -->
              <!--                :rules="[{ message: '請輸入開戶支行' }]" -->
              <!--              /> -->
            </div>
            <div class="text-[15px] lh-[50px] text-assist3">
              <p>存款人信息</p>
              <div>
                <span class="mr-[14px] display-inline-block w-[75px]">存款金额</span>
                <span>{{ state.money }}</span>
              </div>
              <div>
                <span class="mr-[14px] display-inline-block w-[75px]">存款人姓名</span>
                <span>{{ state.name }}</span>
              </div>
            </div>
            <div class="mt-[30px] w-full flex-center">
              <div class="w-[300px]">
                <van-button round block color="#ff5500" class="!text-[15px]" type="primary" native-type="submit">
                  请完成支付后 提交订单
                </van-button>
              </div>
            </div>
          </div>
        </template>
      </van-form>
      <div v-if="state.money" class="my-[14px] w-full text-assist5">
        <p class="mb-[4px]">
          存入金额：
          <span>{{ state.money }}HKD ≈ </span>
          <span class="text-primary">{{
            `${(
              Number(formatToNumber(state.money)) * Number(common.config.xgcard_rate)
            ).toFixed(4)}`
          }}CNY</span>
        </p>
        <p>参考汇率为1HKD ≈ {{ `${common.config.xgcard_rate}` }}CNY</p>
      </div>
      <div class="light-[16px] mt-[40px] w-full lh-[18px] text-assist8">
        <p>温馨提醒</p>
        <p class="mt-[8px]">
          <span class="text-assist3">为确保您的款项及时到账，</span>
          <span>请您留意以下内容</span>
        </p>
        <p class="mt-[8px]">
          1.公司入款账号不定时更换，每次付款之前请认真核对账号再付款，避免造成不必要的损失；
        </p>
        <p class="mt-[8px]">
          2.完成转账后请联系在线客服提供用户名帮您确认是否到账；
        </p>
        <p class="mt-[8px]">
          3.请如实填写大概存入时间；
        </p>
        <p class="mt-[8px]">
          4.请勿存入非整数金额（如存1000.32），以便财务查收；
        </p>
        <p class="mt-[8px]">
          5.转账完成后请保留单据为核对证明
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
