<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import QrcodeVue from 'qrcode.vue'
import copy from 'copy-to-clipboard'
const { t } = useI18n()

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
const USD_ACCOUNT = 'usdAccount'
const usdtList = computed(() => [
  { id: 'TRC20', name: 'TRC20', icon: 'btc' },
  { id: 'ERC20', name: 'ERC20', icon: 'i-carbon:data-connected' },
  { id: USD_ACCOUNT, name: t('deposit.usdAccount'), icon: 'i-carbon:currency-dollar' },
])
const user = useUserStore()
const common = useCommonStore()
const router = useRouter()
const state = reactive({
  currentAmount: '',
  currentUsdt: 'TRC20',
  money: '',
  name: '',
  isNext: false,
  ustd_link: common.config.usdt_trc20,
})

function handleUstd(val: string) {
  state.currentUsdt = val
  if (val === 'TRC20')
    state.ustd_link = common.config.usdt_trc20
  else if (val === 'ERC20')
    state.ustd_link = common.config.usdt_erc
}

function handleAmount(val: string) {
  state.currentAmount = val
  state.money = val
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
    showFailToast(t('deposit.pleaseDepositAmount'))
    return
  }

  if (state.currentUsdt === USD_ACCOUNT) {
    router.push({ path: '/my/deposit/bankCard', query: { type: 'usaAccount', name: state.name, money: state.money } })
    return
  }

  if (
    !(
      +common.config.depost_min <= +state.money
      && +state.money <= +common.config.depost_max
      && +state.money > 0
    )
  ) {
    showFailToast(
      t('deposit.cryptoRange', { min: common.config.depost_min, max: common.config.depost_max }),
    )
  }
  else {
    state.isNext = true
  }
}

function handleCopy(val: string) {
  copy(val)
  showSuccessToast(t('common.copySuccess'))
}
</script>

<template>
  <div class="deposit-sub-page h-full w-full">
    <NavBar :title="t('deposit.cryptoTitle')" />
    <van-form @submit="onSubmit">
      <div v-if="!state.isNext" class="page-body">
        <section class="section-card">
          <h2 class="section-title">
            {{ t('deposit.protocolLabel') }}
          </h2>
          <div class="protocol-list">
            <div
              v-for="(item, index) in usdtList"
              :key="index"
              class="protocol-item"
              :class="{ 'protocol-item--active': state.currentUsdt === item.id }"
              @click="handleUstd(item.id)"
            >
              <div class="protocol-item__icon">
                <svg
                  v-if="item.icon === 'btc'"
                  class="protocol-item__btc"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" stroke="#fff" stroke-width="1.6" />
                  <circle cx="12" cy="12" r="6.2" stroke="#fff" stroke-width="1.2" opacity="0.85" />
                  <path
                    d="M13.8 7.2h-2.1V6h-1.4v1.2H9.3v1.3h1.1c.2 1.1.2 2.2 0 3.3H9.3v1.3h1.9V18h1.4v-1.9h1.9c1.5 0 2.5-.8 2.5-2.1 0-.9-.5-1.5-1.3-1.8 1-.3 1.5-1 1.5-2 0-1.4-1-2-2.4-2Zm-.4 5.6h-1.7V10h1.7c.8 0 1.2.4 1.2 1 0 .6-.4 1-1.2 1Zm0-3.4h-1.7V8.2h1.6c.8 0 1.2.3 1.2.9 0 .6-.4.9-1.1.9Z"
                    fill="#fff"
                  />
                </svg>
                <div v-else :class="item.icon" class="protocol-item__glyph"></div>
              </div>
              <div class="protocol-item__text">
                <p class="protocol-item__brand">
                  {{ t('home.brandAlt') }}
                </p>
                <p class="protocol-item__name">
                  {{ index === 2 ? item.name : item.name.replace('20', '-20') }}
                </p>
              </div>
              <div v-if="state.currentUsdt === item.id" class="protocol-item__check">
                <div i-carbon:checkmark class="text-[12px] text-white"></div>
              </div>
            </div>
          </div>
        </section>

        <section class="section-card">
          <div class="amount-grid">
            <div
              v-for="(item, index) in amountList"
              :key="index"
              class="amount-item"
              :class="{ 'amount-item--active': state.currentAmount === item }"
              @click="handleAmount(item)"
            >
              {{ formatAmount(item, 0) }}
              <div v-if="state.currentAmount === item" class="amount-item__check">
                <div i-carbon:checkmark class="text-[10px] text-white"></div>
              </div>
            </div>
          </div>
        </section>

        <section class="section-card">
          <h2 class="section-title">
            {{ t('record.inAmount') }}
          </h2>
          <van-field
            v-model="state.money"
            name="money"
            class="amount-input"
            :placeholder="t('deposit.pleaseDepositAmount')"
            :rules="[
              { required: true, message: t('deposit.pleaseDepositAmount') },
              {
                validator: (val) => {
                  return (
                    +common.config.depost_min <= +val
                    && +val <= +common.config.depost_max
                    && +val > 0
                  );
                },
                message: t('deposit.cryptoRange', { min: common.config.depost_min, max: common.config.depost_max }),
              },
            ]"
          />
          <van-field
            v-if="state.currentUsdt === USD_ACCOUNT"
            v-model="state.name"
            name="name"
            class="amount-input mt-[12px]"
            :placeholder="t('deposit.pleaseDepositor')"
            :rules="[
              { required: true, message: t('deposit.pleaseDepositor') },
            ]"
          />
          <div v-if="state.money" class="rate-tip">
            <p>
              {{ t('deposit.inAmountLabel') }}
              <span>{{ t('deposit.usdAmountApprox', { n: state.money }) }}</span>
              <span class="rate-tip__highlight">{{
                `${(
                  Number(state.money) * Number(common.config.usdt_rate)
                ).toFixed(4)}`
              }}CNY</span>
            </p>
            <p>{{ t('deposit.goldPriceUsdtUsd', { price: common.config.usdt_rate }) }}</p>
          </div>
        </section>

        <div class="action-wrap">
          <van-button class="submit-btn" round block @click="toNext">
            {{ t('deposit.next') }}
          </van-button>
        </div>

        <div v-if="state.currentUsdt !== USD_ACCOUNT" class="footer-tip">
          <span>{{ t('deposit.clickNext') }}</span>
          <a :href="common.config.kefu_link" class="footer-tip__link">{{ t('common.onlineService') }}</a>。
        </div>
      </div>

      <div v-else class="page-body">
        <section class="section-card qrcode-card">
          <div class="qrcode-wrap">
            <QrcodeVue
              :value="state.ustd_link"
              level="H"
              class="!h-[130px] !w-[130px]"
            />
          </div>
          <p class="qrcode-tip">
            {{ t('deposit.copyQr') }}<span class="text-accent">{{ t('common.copy') }}</span>
          </p>
        </section>

        <section class="section-card">
          <p class="section-title">
            {{ t('deposit.usdtWallet') }}
          </p>
          <div class="address-box">
            <p class="address-box__text">
              {{ state.ustd_link }}
            </p>
            <button type="button" class="copy-btn" @click="handleCopy(state.ustd_link)">
              Copy
            </button>
          </div>
        </section>

        <section class="section-card summary-card">
          <div class="summary-row">
            <span>{{ t('record.inAmount') }}：</span>
            <span>{{ state.money }} USDT</span>
            <span class="mx-[4px]">≈</span>
            <span class="text-accent">{{
              `${(
                Number(state.money) * Number(common.config.usdt_rate)
              ).toFixed(2)}`
            }}</span>
          </div>
          <div class="summary-row">
            <span>{{ t('deposit.actualAmount') }}</span>
            <span class="text-accent">{{
              `${(
                Number(state.money) * Number(common.config.usdt_rate)
              ).toFixed(2)}`
            }}</span>
          </div>
          <p class="summary-note">
            {{ t('deposit.feeHint') }}
          </p>
        </section>

        <div class="action-wrap">
          <van-button class="submit-btn" round block native-type="submit">
            {{ t('deposit.submitAfterPay2') }}
          </van-button>
        </div>

        <div class="footer-tip">
          {{ t('deposit.depositIssue') }}
          <a
            :href="common.config.kefu_link"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-tip__link"
          >{{ t('common.onlineService') }}</a>
        </div>
      </div>
    </van-form>
  </div>
</template>

<style scoped lang="scss">
.deposit-sub-page {
  min-height: 100%;
  background: #FFF7F0;
}

.page-body {
  padding: 16px;
}

.section-card {
  margin-bottom: 14px;
  padding: 16px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(255, 102, 0, 0.05);
}

.section-title {
  margin-bottom: 14px;
  font-size: 15px;
  font-weight: 600;
  color: #444;
}

.protocol-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.protocol-item {
  position: relative;
  display: flex;
  align-items: center;
  width: calc(50% - 6px);
  min-height: 78px;
  padding: 12px;
  background: #FAFAFA;
  border: 1px solid #EEE;
  border-radius: 12px;
  transition: all 0.2s ease;

  &--active {
    background: #FFFAF5;
    border-color: rgba(255, 136, 68, 0.45);
    box-shadow: 0 2px 8px rgba(255, 136, 68, 0.08);
  }

  &__icon {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: linear-gradient(145deg, #ff8533 0%, #ff6600 100%);
    box-shadow: 0 4px 10px rgba(255, 102, 0, 0.2);
  }

  &__glyph {
    font-size: 22px;
    color: #fff;
  }

  &__btc {
    width: 28px;
    height: 28px;
  }

  &__text {
    margin-left: 8px;
    min-width: 0;
  }

  &__brand {
    margin-bottom: 4px;
    font-size: 13px;
    color: #888;
  }

  &__name {
    font-size: 15px;
    font-weight: 600;
    color: #333;
  }

  &__check {
    position: absolute;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    background: #FF8844;
    border-radius: 10px 0 12px 0;
  }
}

.amount-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px 8px;
}

.amount-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  font-size: 14px;
  color: #444;
  background: #FAFAFA;
  border: 1px solid #EEE;
  border-radius: 10px;
  transition: all 0.2s ease;

  &--active {
    color: #E07A3A;
    background: #FFFAF5;
    border-color: rgba(255, 136, 68, 0.45);
    font-weight: 600;
  }

  &__check {
    position: absolute;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    background: #FF8844;
    border-radius: 8px 0 10px 0;
  }
}

.rate-tip {
  margin-top: 12px;
  font-size: 13px;
  line-height: 1.6;
  color: #999;

  &__highlight {
    color: #E07A3A;
  }
}

.action-wrap {
  margin-top: 8px;
  padding: 0 8px;
}

.submit-btn {
  height: 46px;
  border: none;
  background: linear-gradient(135deg, #FFB380 0%, #FF9955 100%);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 4px 14px rgba(255, 136, 68, 0.22);
}

.footer-tip {
  margin-top: 18px;
  padding: 0 8px 8px;
  font-size: 13px;
  line-height: 1.6;
  text-align: center;
  color: #999;

  &__link {
    color: #E07A3A;
    text-decoration: underline;
  }
}

.text-accent {
  color: #E07A3A;
}

.qrcode-card {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.qrcode-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 160px;
  height: 160px;
  background: #FAFAFA;
  border-radius: 12px;
}

.qrcode-tip {
  margin-top: 16px;
  font-size: 14px;
  color: #999;
  text-align: center;
}

.address-box {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px;
  background: #FAFAFA;
  border-radius: 10px;

  &__text {
    flex: 1;
    font-size: 14px;
    line-height: 1.5;
    color: #555;
    word-break: break-all;
  }
}

.copy-btn {
  flex-shrink: 0;
  padding: 6px 14px;
  border: none;
  border-radius: 6px;
  background: #FF9955;
  color: #fff;
  font-size: 13px;
}

.summary-card {
  font-size: 14px;
  color: #666;
}

.summary-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 10px;
}

.summary-note {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.5;
  color: #E07A3A;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF9955 !important;
  }

  .van-nav-bar__title {
    color: #333;
    font-weight: 600;
  }

  .amount-input {
    padding: 0;
    background: #FAFAFA;
    border: 1px solid #EEE;
    border-radius: 10px;

    .van-field__body {
      padding: 12px 14px;
    }

    .van-cell:after {
      display: none;
    }

    input {
      font-size: 15px;
      color: #333;
    }

    input::placeholder {
      color: #BBB;
    }
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
