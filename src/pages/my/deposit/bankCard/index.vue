<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import { formatMoney1, formatToNumber } from '~/utils/tools'
const { t } = useI18n()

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
    showFailToast(t('deposit.pleaseDepositorInput'))
    return
  }
  if (!state.money) {
    showFailToast(t('deposit.pleaseRechargeAmount'))
    return
  }

  if (!isPositiveInteger.test(state.money)) {
    showFailToast(t('common.pleasePositiveInt'))
  }
  else if (
    !(
      +common.config.depost_min <= +state.money
      && +state.money <= +common.config.depost_max
      && +state.money > 0
    )
  ) {
    showFailToast(
      t('deposit.depositRange', { min: common.config.depost_min, max: common.config.depost_max }),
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
    <NavBar :title="state.ifUsaAccount ? t('deposit.usd') : t('deposit.unionpay')" />
    <div class="w-full p-[20px]">
      <h2 v-if="!state.isNext" class="mb-[10px] text-md">
        {{ t('deposit.depositAmountLabel') }}
      </h2>
      <van-form @submit="onSubmit">
        <template v-if="!state.isNext">
          <van-field
            v-model="state.formatMoney" :formatter="formatter" format-trigger="onChange" class="app-money"
            name="money" label="￥" :placeholder="t('deposit.depositAmount')" :rules="[
              { required: true, message: t('deposit.depositAmount') },
              {
                validator: (value) => {
                  const val = formatToNumber(value)
                  return isPositiveNumber.test(val)
                },
                message: t('common.pleasePositiveInt'),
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
                message: t('deposit.depositRange', { min: formatMoney1(common.config.depost_min), max: formatMoney1(common.config.depost_max) }),
              }]"
            @update:model-value="(value:any) => {
              state.currentAmount = value.replace(/\D/g, '')
            }"
          />
          <div class="mt-[10px] w-full flex-start-center py-[10px] text-sm">
            <span class="text-assist7">{{ t('deposit.limitLabel') }}</span>
            <span class="text-[#222]">{{ formatMoney1(common.config.depost_min) }} - {{
              formatMoney1(common.config.depost_max) }}￥
            </span>
          </div>
          <h2 class="my-[20px] text-md">
            {{ t('deposit.chooseAmount') }}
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
              v-model="state.name" name="name" :label="t('deposit.depositor')" :placeholder="t('deposit.pleaseDepositor')"
              :rules="[{ required: true, message: t('deposit.pleaseDepositor') }]"
            />
          </div>

          <div class="mt-[30px] w-full flex-center">
            <div class="w-[300px]">
              <van-button color="#FF6600" round block native-type="submit" @click="toNext">
                {{ t('common.submit') }}
              </van-button>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="">
            <div @click="toPage('/customer')">
              <van-field
                name="card_name" :label="t('deposit.recvBank')" required :placeholder="t('deposit.pleaseRecvBank')"
                :rules="[{ message: t('deposit.pleaseRecvBank') }]"
              />
              <van-field
                name="card_name" :label="t('deposit.recvName')" required :placeholder="t('deposit.pleaseRecvName')"
                :rules="[{ message: t('deposit.pleaseRecvName') }]"
              />
              <van-field
                name="card_name" :label="t('deposit.recvAccount')" required :placeholder="t('deposit.pleaseRecvAccount')"
                :rules="[{ message: t('deposit.pleaseRecvAccount') }]"
              />
              <van-field
                v-if="!state.ifUsaAccount"
                name="card_name" :label="t('deposit.recvBranch')" required :placeholder="t('deposit.pleaseRecvBranch')"
                :rules="[{ message: t('deposit.pleaseRecvBranch') }]"
              />
            </div>
            <template v-if="state.ifUsaAccount">
              <div class="text-[15px] lh-[50px] text-assist3">
                <p>{{ t('deposit.depositorInfo') }}</p>
                <div>
                  <span class="mr-[14px] display-inline-block w-[75px]">{{ t('deposit.depositAmountLabel') }}</span>
                  <span>{{ state.usaMoney }}</span>
                </div>
                <div>
                  <span class="mr-[14px] display-inline-block w-[75px]">{{ t('deposit.depositor') }}</span>
                  <span>{{ state.usaName }}</span>
                </div>
              </div>
            </template>
            <template v-else>
              <div class="text-[15px] lh-[50px] text-assist3">
                <p>{{ t('deposit.depositorInfo') }}</p>
                <div>
                  <span class="mr-[14px] display-inline-block w-[75px]">{{ t('deposit.depositAmountLabel') }}</span>
                  <span>{{ state.money }}</span>
                </div>
                <div>
                  <span class="mr-[14px] display-inline-block w-[75px]">{{ t('deposit.depositor') }}</span>
                  <span>{{ state.name }}</span>
                </div>
              </div>
            </template>

<!--            <div class="text-[15px] lh-[50px] text-[#323233]">-->
<!--              <p>存款人信息</p>-->
<!--              <div>-->
<!--                <span class="mr-[14px] display-inline-block w-[75px]">{{ t('deposit.depositAmountLabel') }}</span>-->
<!--                <span>{{ state.money }}</span>-->
<!--              </div>-->
<!--              <div>-->
<!--                <span class="mr-[14px] display-inline-block w-[75px]">{{ t('deposit.depositor') }}</span>-->
<!--                <span>{{ state.name }}</span>-->
<!--              </div>-->
<!--            </div>-->


            <div class="mt-[30px] w-full flex-center">
              <div class="w-[300px]">
                <van-button color="#FF6600" round block class="!text-[15px]" native-type="submit">
                  {{ t('deposit.submitAfterPay') }}
                </van-button>
              </div>
            </div>
          </div>
        </template>
      </van-form>
      <div class="light-[16px] mt-[40px] w-full lh-[18px] text-assist8">
        <p>{{ t('deposit.warmTip') }}</p>
        <p class="mt-[8px]">
          <span class="text-[#FF6600]">{{ t('deposit.metalTip1') }}</span>
          <span>{{ t('deposit.metalTip2') }}</span>
        </p>
        <p class="mt-[8px]">
          {{ t('deposit.extraRule1') }}
        </p>
        <p class="mt-[8px]">
          {{ t('deposit.extraRule2') }}
        </p>
        <p class="mt-[8px]">
          {{ t('deposit.extraRule3') }}
        </p>
        <template v-if="state.ifUsaAccount">
          <p class="mt-[8px]">
            {{ t('deposit.extraRule4alt') }}
          </p>
        </template>
        <template>
          <p class="mt-[8px]">
            {{ t('deposit.extraRule4') }}
          </p>
          <p class="mt-[8px]">
            {{ t('deposit.extraRule5') }}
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
