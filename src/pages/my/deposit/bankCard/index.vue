<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import { formatMoney1, formatToNumber } from '~/utils/tools'

const amountList = ['500', '5000', '10000', '20000', '50000', '100000', '200000', '500000']
const { toNewWindow } = useNewWindow()
const common = useCommonStore()
const router = useRouter()
const state = reactive({
  currentAmount: '',
  money: '',
  formatMoney: '',
  name: '',
  isNext: false,
  usaMoney:'',
  usaName:'',
  ifUsaAccount:false  //是否是美元账户跳过来的
})
function initAccount(){
  const route = useRoute()
  state.ifUsaAccount = route.query.type === 'usaAccount'
  state.usaMoney = <string>route.query.money
  state.usaName = <string>route.query.name
  // usaMoney:'',
  //   usaName:'',
  if(state.ifUsaAccount){
    state.isNext = true
  }
}
initAccount()
function handleAmount(val: string) {
  state.currentAmount = val
  state.formatMoney = val
}
function toNext() {
  state.money = formatToNumber(state.formatMoney)
  if (!state.name) {
    showFailToast('請輸入存款人姓名')
    return
  }
  if (!state.money) {
    showFailToast('請輸入充值金額')
    return
  }

  if (!isPositiveInteger.test(state.money)) {
    showFailToast('請輸入正整數')
  }
  else if (
    !(
      +common.config.depost_min <= +state.money
      && +state.money <= +common.config.depost_max
      && +state.money > 0
    )
  ) {
    showFailToast(
      `單筆入金範圍：${common.config.depost_min} - ${common.config.depost_max}`,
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
    name: state.ifUsaAccount ? state.usaName : state.name,
    money: state.ifUsaAccount ? state.usaMoney : state.money,
    style: state.ifUsaAccount ? 2 : 1,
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
  <div class="deposit-sub-page h-full w-full">
    <NavBar :title="state.ifUsaAccount ? '美元帳戶存入' : '中國銀聯存入'" />
    <div class="w-full p-[20px]">
      <h2 v-if="!state.isNext" class="mb-[10px] text-md">
        存款金額
      </h2>
      <van-form @submit="onSubmit">
        <template v-if="!state.isNext">
          <van-field
            v-model="state.formatMoney" :formatter="formatter" format-trigger="onChange" class="app-money"
            name="money" label="￥" placeholder="請輸入存款金額" :rules="[
              { required: true, message: '請輸入存款金額' },
              {
                validator: (value) => {
                  const val = formatToNumber(value)
                  return isPositiveNumber.test(val)
                },
                message: '請輸入正整數',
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
                message: `單筆入金範圍：${formatMoney1(common.config.depost_min)} - ${formatMoney1(common.config.depost_max)}`,
              }]"
            @update:model-value="(value) => {
              state.currentAmount = String(value).replace(/\D/g, '')
            }"
          />
          <div class="mt-[10px] w-full flex-start-center py-[10px] text-sm">
            <span class="text-assist7">單筆存款限額：</span>
            <span class="text-[#222]">{{ formatMoney1(common.config.depost_min) }} - {{
              formatMoney1(common.config.depost_max) }}￥
            </span>
          </div>
          <h2 class="my-[20px] text-md">
            選擇金額
          </h2>
          <div class="flex-start-center-warp">
            <div
              v-for="(item, index) in amountList" :key="index" class="mb-[14px] w-[25%] flex-center"
              @click="handleAmount(`${item}`)"
            >
              <div
                class="h-[30px] w-[72px] flex-center rounded-[8px] bg-white shadow-base"
                :class="state.currentAmount === item && 'amount-active'
                "
              >
                {{ formatMoney1(`${item}`) }}
              </div>
            </div>
          </div>
          <div class="mt-[10px] w-full border-b-solid border-light">
            <van-field
              v-model="state.name" name="name" label="存款人姓名" placeholder="請填寫存款人姓名"
              :rules="[{ required: true, message: '請填寫存款人姓名' }]"
            />
          </div>

          <div class="mt-[30px] w-full flex-center">
            <div class="w-[300px]">
              <van-button color="#FF6600" round block native-type="submit" @click="toNext">
                提交
              </van-button>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="">
            <div @click="toPage('/customer')">
              <van-field
                name="card_name" label="收款銀行" required placeholder="請聯繫在線客服獲取收款銀行"
                :rules="[{ message: '請輸入收款銀行' }]"
              />
              <van-field
                name="card_name" label="收款戶名" required placeholder="請聯繫在線客服獲取收款戶名"
                :rules="[{ message: '請輸入收款戶名' }]"
              />
              <van-field
                name="card_name" label="收款賬號" required placeholder="請聯繫在線客服獲取收款賬號"
                :rules="[{ message: '請輸入收款賬號' }]"
              />
              <van-field
                v-if="!state.ifUsaAccount"
                name="card_name" label="開戶支行" required placeholder="請聯繫在線客服獲取開戶支行"
                :rules="[{ message: '請輸入開戶支行' }]"
              />
            </div>
            <template v-if="state.ifUsaAccount">
              <div class="text-[15px] lh-[50px] text-assist3">
                <p>存款人信息</p>
                <div>
                  <span class="mr-[14px] display-inline-block w-[75px]">存款金額</span>
                  <span>{{ state.usaMoney }}</span>
                </div>
                <div>
                  <span class="mr-[14px] display-inline-block w-[75px]">存款人姓名</span>
                  <span>{{ state.usaName }}</span>
                </div>
              </div>
            </template>
            <template v-else>
              <div class="text-[15px] lh-[50px] text-assist3">
                <p>存款人信息</p>
                <div>
                  <span class="mr-[14px] display-inline-block w-[75px]">存款金額</span>
                  <span>{{ state.money }}</span>
                </div>
                <div>
                  <span class="mr-[14px] display-inline-block w-[75px]">存款人姓名</span>
                  <span>{{ state.name }}</span>
                </div>
              </div>
            </template>

<!--            <div class="text-[15px] lh-[50px] text-[#323233]">-->
<!--              <p>存款人信息</p>-->
<!--              <div>-->
<!--                <span class="mr-[14px] display-inline-block w-[75px]">存款金額</span>-->
<!--                <span>{{ state.money }}</span>-->
<!--              </div>-->
<!--              <div>-->
<!--                <span class="mr-[14px] display-inline-block w-[75px]">存款人姓名</span>-->
<!--                <span>{{ state.name }}</span>-->
<!--              </div>-->
<!--            </div>-->


            <div class="mt-[30px] w-full flex-center">
              <div class="w-[300px]">
                <van-button color="#FF6600" round block class="!text-[15px]" native-type="submit">
                  請完成支付後 提交訂單
                </van-button>
              </div>
            </div>
          </div>
        </template>
      </van-form>
      <div class="light-[16px] mt-[40px] w-full lh-[18px] text-assist8">
        <p>溫馨提醒</p>
        <p class="mt-[8px]">
          <span class="text-[#FF6600]">為確保您的款項及時到賬，</span>
          <span>請您留意以下內容</span>
        </p>
        <p class="mt-[8px]">
          1.公司入款賬號不定時更換，每次付款之前請認真核對賬號再付款，避免造成不必要的損失；
        </p>
        <p class="mt-[8px]">
          2.完成轉賬後請聯繫在線客服提供用戶名幫你確認是否到賬；
        </p>
        <p class="mt-[8px]">
          3.請如實填寫大概入金時間；
        </p>
        <template v-if="state.ifUsaAccount">
          <p class="mt-[8px]">
            4.轉賬完成後請保留單據為核對證明
          </p>
        </template>
        <template v-else>
          <p class="mt-[8px]">
            4.請勿存入非整數金額（如存1000.32），以便財務查收；
          </p>
          <p class="mt-[8px]">
            5.轉賬完成後請保留單據為核對證明
          </p>
        </template>

      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.deposit-sub-page {
  min-height: 100%;
  background: #FFF7F0;
}

.amount-active {
  background: #fff !important;
  border: 1px solid #FF6600;
  color: #FF6600;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF6600 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }

  .van-cell {
    padding: 16px 0px;
    background: transparent;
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
