<script setup lang="ts">
import { showFailToast, showSuccessToast } from 'vant'
import QrcodeVue from 'qrcode.vue'
import copy from 'copy-to-clipboard'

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
const usdtList = [
  { name: 'TRC20', icon: 'btc' },
  { name: 'ERC20', icon: 'i-carbon:data-connected' },
  { name: '美元帳戶', icon: 'i-carbon:currency-dollar' },
]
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
  state.ustd_link = val === 'TRC20' ? common.config.usdt_trc20 : common.config.usdt_erc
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
    showFailToast('請填寫充值金額')
    return
  }

  if (state.currentUsdt === '美元帳戶') {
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
      `單筆存入範圍：${common.config.depost_min} - ${common.config.depost_max}`,
    )
  }
  else {
    state.isNext = true
  }
}

function handleCopy(val: string) {
  copy(val)
  showSuccessToast('複製成功')
}
</script>

<template>
  <div class="deposit-form-page">
    <div class="deposit-form-hero">
      <NavBar title="數字貨幣存入" />
      <div class="deposit-form-hero__copy">
        <p>Deposit</p>
        <h2>數字貨幣存入</h2>
        <span>USDT / 美元帳戶 · 單筆限額 {{ common.config.depost_min }} - {{ common.config.depost_max }}</span>
      </div>
    </div>

    <van-form class="deposit-form-sheet" @submit="onSubmit">
      <template v-if="!state.isNext">
        <section class="deposit-card">
          <p class="deposit-card__kicker">
            Network
          </p>
          <h3>選擇協定</h3>
          <div class="protocol-list">
            <button
              v-for="(item, index) in usdtList"
              :key="item.name"
              type="button"
              class="protocol-item"
              :class="{ 'protocol-item--active': state.currentUsdt === item.name }"
              @click="handleUstd(item.name)"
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
                <p>永明</p>
                <strong>{{ index === 2 ? item.name : item.name.replace('20', '-20') }}</strong>
              </div>
            </button>
          </div>
        </section>

        <section class="deposit-card">
          <p class="deposit-card__kicker">
            Quick
          </p>
          <h3>選擇金額</h3>
          <div class="amount-grid">
            <button
              v-for="item in amountList"
              :key="item"
              type="button"
              class="amount-chip"
              :class="{ 'amount-chip--active': state.currentAmount === item }"
              @click="handleAmount(item)"
            >
              {{ formatAmount(item, 0) }}
            </button>
          </div>
        </section>

        <section class="deposit-card">
          <p class="deposit-card__kicker">
            Amount
          </p>
          <h3>存入金額</h3>
          <van-field
            v-model="state.money"
            name="money"
            class="amount-input"
            placeholder="請輸入存入金額"
            :rules="[
              { required: true, message: '請填寫存入金額' },
              {
                validator: (val) => {
                  return (
                    +common.config.depost_min <= +val
                    && +val <= +common.config.depost_max
                    && +val > 0
                  );
                },
                message: `單筆存入範圍：${common.config.depost_min} - ${common.config.depost_max}`,
              },
            ]"
          />
          <van-field
            v-if="state.currentUsdt === '美元帳戶'"
            v-model="state.name"
            name="name"
            class="amount-input mt-[12px]"
            placeholder="請填寫存款人姓名"
            :rules="[
              { required: true, message: '請填寫存款人姓名' },
            ]"
          />
        </section>

        <div v-if="state.money" class="rate-box">
          <p>
            存入金額：{{ state.money }} USDT/美元 ≈
            <strong>{{
              `${(
                Number(state.money) * Number(common.config.usdt_rate)
              ).toFixed(4)}`
            }} CNY</strong>
          </p>
          <p>參考匯率 1 USDT/美元 ≈ {{ common.config.usdt_rate }} CNY</p>
        </div>

        <van-button class="deposit-submit" round block @click="toNext">
          下一步
        </van-button>

        <p v-if="state.currentUsdt !== '美元帳戶'" class="footer-tip">
          點擊下一步獲取錢包地址。存入遇到問題，請聯繫
          <a :href="common.config.kefu_link">在線客服</a>。
        </p>
      </template>

      <template v-else>
        <section class="deposit-card qrcode-card">
          <p class="deposit-card__kicker">
            Wallet
          </p>
          <h3>掃描轉賬</h3>
          <div class="qrcode-wrap">
            <QrcodeVue
              :value="state.ustd_link"
              level="H"
              class="!h-[130px] !w-[130px]"
            />
          </div>
          <p class="qrcode-tip">
            掃描 QR 碼，或複製下方錢包地址
          </p>
        </section>

        <section class="deposit-card">
          <p class="deposit-card__kicker">
            Address
          </p>
          <h3>USDT 錢包地址</h3>
          <div class="address-box">
            <p>{{ state.ustd_link }}</p>
            <button type="button" class="copy-btn" @click="handleCopy(state.ustd_link)">
              複製
            </button>
          </div>
        </section>

        <section class="deposit-card">
          <p class="deposit-card__kicker">
            Summary
          </p>
          <h3>訂單明細</h3>
          <div class="info-rows">
            <div>
              <span>存入金額</span>
              <span>{{ state.money }} USDT ≈ {{
                `${(
                  Number(state.money) * Number(common.config.usdt_rate)
                ).toFixed(2)}`
              }}</span>
            </div>
            <div>
              <span>實際金額</span>
              <span>{{
                `${(
                  Number(state.money) * Number(common.config.usdt_rate)
                ).toFixed(2)}`
              }}</span>
            </div>
          </div>
          <p class="summary-note">
            交易所可能會收取手續費
          </p>
        </section>

        <van-button class="deposit-submit" round block native-type="submit">
          請完成支付後提交訂單
        </van-button>

        <p class="footer-tip">
          存入遇到問題？請聯繫
          <a
            :href="common.config.kefu_link"
            target="_blank"
            rel="noopener noreferrer"
          >在線客服</a>
        </p>
      </template>
    </van-form>
  </div>
</template>

<style scoped lang="scss">
@import '../deposit-form.scss';

.protocol-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.protocol-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: calc(50% - 5px);
  min-height: 76px;
  padding: 12px;
  text-align: left;
  background: #F6F8FC;
  border: 1px solid transparent;
  border-radius: 14px;
  cursor: pointer;

  &--active {
    background: #FFF8E1;
    border-color: #FFC20E;
  }

  &__icon {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    color: #fff;
    background: #003087;
    border-radius: 12px;
  }

  &__glyph {
    font-size: 20px;
  }

  &__btc {
    width: 26px;
    height: 26px;
  }

  &__text p {
    margin: 0;
    color: #8A94A6;
    font-size: 11px;
  }

  &__text strong {
    display: block;
    margin-top: 2px;
    color: #003087;
    font-size: 14px;
    font-weight: 700;
  }
}

.qrcode-card {
  text-align: center;
}

.qrcode-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 160px;
  height: 160px;
  margin: 0 auto;
  background: #F6F8FC;
  border-radius: 16px;
}

.qrcode-tip {
  margin: 12px 0 0;
  color: #8A94A6;
  font-size: 13px;
}

.address-box {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  background: #F6F8FC;
  border-radius: 12px;

  p {
    flex: 1;
    margin: 0;
    color: #1A1A1A;
    font-size: 13px;
    line-height: 1.5;
    word-break: break-all;
  }
}

.copy-btn {
  flex-shrink: 0;
  padding: 6px 12px;
  color: #003087;
  font-size: 13px;
  font-weight: 700;
  background: #FFC20E;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}

.summary-note {
  margin: 10px 0 0;
  color: #8A94A6;
  font-size: 12px;
}

.footer-tip {
  margin: 14px 4px 0;
  color: #8A94A6;
  font-size: 12px;
  line-height: 1.6;
  text-align: center;

  a {
    color: #003087;
    font-weight: 600;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
