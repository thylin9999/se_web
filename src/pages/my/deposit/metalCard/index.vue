<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import { formatMoney1, formatToNumber } from '~/utils/tools'
const { t } = useI18n()

const amountList = ['10', '50', '100', '500', '1000', '2000', '5000', '10000']
const common = useCommonStore()
const { toNewWindow } = useNewWindow()
const { fetchGlobalConfigs } = useGlobalData()

const router = useRouter()
const state = reactive({
  currentAmount: '',
  money: '',
  name: '',
  isNext: false,
})

const goldPrice = computed(() => {
  const raw = common.config?.gold_price
  if (raw === undefined || raw === null || raw === '')
    return 0
  const price = Number(String(raw).trim())
  return Number.isFinite(price) && price > 0 ? price : 0
})

onMounted(async () => {
  await fetchGlobalConfigs()
})

const cnyAmount = computed(() => {
  const grams = Number(formatToNumber(state.money))
  if (!grams || !goldPrice.value)
    return 0
  return Number((grams * goldPrice.value).toFixed(4))
})

function validateCnyRange(showToast = true) {
  if (!goldPrice.value) {
    if (showToast)
      showFailToast(t('deposit.goldNotReady'))
    return false
  }
  const cny = cnyAmount.value
  if (
    !(
      +common.config.depost_min <= cny
      && cny <= +common.config.depost_max
      && cny > 0
    )
  ) {
    if (showToast) {
      showFailToast(
        t('deposit.depositRangeCny', { min: formatMoney1(common.config.depost_min), max: formatMoney1(common.config.depost_max) }),
      )
    }
    return false
  }
  return true
}

function handleAmount(val: string) {
  state.currentAmount = val
  state.money = formatToNumber(val)
}
function toNext() {
  state.money = formatToNumber(state.money)
  if (!state.name) {
    showFailToast(t('deposit.pleaseDepositorInput'))
    return
  }
  if (!state.money) {
    showFailToast(t('deposit.pleaseRechargeGrams'))
    return
  }
  if (!validateCnyRange())
    return
  state.isNext = true
}

function toPage(path: string) {
  // router.push(path)  内嵌客服页面暂停使用
  toNewWindow(common.config.kefu_link) // 改为外链
}
async function onSubmit() {
  if (!validateCnyRange())
    return
  const res = await userRecharge({
    name: state.name,
    money: formatToNumber(state.money),
    style: 4, // 贵金属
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
    <NavBar :title="t('deposit.metal')" />
    <div class="w-full p-[20px]">
      <h2 v-if="!state.isNext" class="mb-[10px] text-md">
        {{ t('deposit.gramsLabel') }}
      </h2>
      <van-form @submit="onSubmit">
        <template v-if="!state.isNext">
          <van-field
            v-model="state.money" :formatter="formatter" format-trigger="onChange" class="app-money"
            name="money" label="" :placeholder="t('deposit.depositGrams')" :rules="[
              { required: true, message: t('deposit.depositGrams') },
              {
                validator: (value) => {
                  const val = formatToNumber(value)
                  return isPositiveNumber.test(val)
                },
                message: t('common.pleasePositiveInt'),
              },
              {
                validator: () => validateCnyRange(false),
                message: t('deposit.depositRangeCny', { min: formatMoney1(common.config.depost_min), max: formatMoney1(common.config.depost_max) }),
              }]"
            @update:model-value="(value:any) => {
              state.currentAmount = value.replace(/\D/g, '')
            }"
          />
          <div class="mt-[10px] w-full flex-start-center py-[10px] text-sm">
            <span class="text-assist7">{{ t('deposit.limitCny') }}</span>
            <span class="text-[#222]">{{ formatMoney1(common.config.depost_min) }} - {{
              formatMoney1(common.config.depost_max) }}
            </span>
          </div>
          <h2 class="my-[20px] text-md">
            {{ t('deposit.chooseGrams') }}
          </h2>
          <div class="flex-start-center-warp">
            <div
              v-for="(item, index) in amountList" :key="index" class="mb-[14px] w-[25%] flex-center"
              @click="handleAmount(`${item}`)"
            >
              <div
                class="h-[30px] w-[72px] flex-center rounded-[8px] bg-white shadow-base"
                :class="
                  state.currentAmount === item && 'amount-active'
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
              <van-button color="#FF6600" native-type="submit" round block @click="toNext">
                {{ t('common.submit') }}
              </van-button>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="">
            <div @click="toPage('/customer')">
              <!--              <van-field -->
              <!--                name="card_name" :label="t('deposit.recvBank')" required :placeholder="t('deposit.pleaseRecvBank')" -->
              <!--                :rules="[{ message: t('deposit.pleaseRecvBank') }]" -->
              <!--              /> -->
              <!--              <van-field -->
              <!--                name="card_name" :label="t('deposit.recvName')" required :placeholder="t('deposit.pleaseRecvName')" -->
              <!--                :rules="[{ message: t('deposit.pleaseRecvName') }]" -->
              <!--              /> -->
              <!--              <van-field -->
              <!--                name="card_name" :label="t('deposit.recvAccount')" required :placeholder="t('deposit.pleaseRecvAccount')" -->
              <!--                :rules="[{ message: t('deposit.pleaseRecvAccount') }]" -->
              <!--              /> -->
              <!--              <van-field -->
              <!--                name="card_name" :label="t('deposit.recvBranch')" required :placeholder="t('deposit.pleaseRecvBranch')" -->
              <!--                :rules="[{ message: t('deposit.pleaseRecvBranch') }]" -->
              <!--              /> -->
            </div>
            <div class="text-[15px] lh-[50px] text-[#323233]">
              <p>{{ t('deposit.depositorInfo') }}</p>
              <div>
                <span class="mr-[14px] display-inline-block w-[75px]">{{ t('deposit.gramsLabel') }}</span>
                <span>{{ state.money }}</span>
              </div>
              <div>
                <span class="mr-[14px] display-inline-block w-[75px]">{{ t('deposit.depositor') }}</span>
                <span>{{ state.name }}</span>
              </div>
            </div>
            <div class="mt-[30px] w-full flex-center">
              <div class="w-[300px]">
                <van-button round block class="!text-[15px]" type="primary" native-type="submit">
                  {{ t('deposit.submitAfterPay') }}
                </van-button>
              </div>
            </div>
          </div>
        </template>
      </van-form>
      <div v-if="state.money && goldPrice" class="my-[14px] w-full text-assist5">
        <p class="mb-[4px]">
          {{ t('deposit.gramsLabel') }}：
          <span>{{ formatToNumber(state.money) }}g ≈ </span>
          <span class="text-[#FF6600]">{{ cnyAmount.toFixed(4) }}CNY</span>
        </p>
        <p>{{ t('deposit.goldPriceHint', { price: goldPrice }) }}</p>
      </div>
      <div v-else-if="state.money && !goldPrice" class="my-[14px] w-full text-[#FF6600] text-assist5">
        {{ t('deposit.goldNotReady') }}
      </div>
      <div class="light-[16px] mt-[40px] w-full lh-[18px] text-assist8">
        <p>{{ t('deposit.warmTip') }}</p>
        <p class="mt-[8px]">
          <span class="text-[#FF6600]">{{ t('deposit.metalTip1') }}</span>
          <span>{{ t('deposit.metalTip2') }}</span>
        </p>
        <!--        <p class="mt-[8px]"> -->
        <!--          1.公司入款賬號不定時更換，每次付款之前請認真核對賬號再付款，避免造成不必要的損失； -->
        <!--        </p> -->
        <p class="mt-[8px]">
          {{ t('deposit.metalRule1') }}
        </p>
        <p class="mt-[8px]">
          {{ t('deposit.metalRule2') }}
        </p>
        <!--        <p class="mt-[8px]"> -->
        <!--          3.請勿存入非整數克数（如存1000.32），以便財務查收； -->
        <!--        </p> -->
        <p class="mt-[8px]">
          {{ t('deposit.metalRule3') }}
        </p>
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
