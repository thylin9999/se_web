<script setup lang="ts">
import { showSuccessToast } from 'vant'
const { t } = useI18n()

// import numberCard from '~/assets/images/user/number_active.png'

const router = useRouter()
const { fetchGlobalUserInfo } = useGlobalData()

const state = reactive({
  remark: '',
  style: 'TRC20',
  wallet: '',
  trade_password: '',
  passwordStatus: false,
})

function toPage(path: string) {
  router.push(path)
}

async function onSubmit(values: any) {
  const res = await addWallet({
    remark: values.remark,
    style: values.style,
    wallet: values.wallet,
    trade_password: values.trade_password,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    fetchGlobalUserInfo()
    toPage('/my/userCenter/payCard?id=0')
  }
}
function setStyle(style: string) {
  state.style = style
}
</script>

<template>
  <div class="add-page h-full w-full">
    <NavBar :title="t('my.addCrypto')" />
    <div class="w-full p-[15px]">
      <van-form @submit="onSubmit">
        <van-cell-group class="form-group">
          <van-field
            v-model="state.remark"
            name="remark"
            :label="t('my.alias')"
            required
            :placeholder="t('my.pleaseAlias')"
            :rules="[{ required: true, message: t('my.pleaseAlias') }]"
          />

          <van-field v-model="state.style" :label="t('my.protocol')" required name="style" :rules="[{ required: true, message: t('my.pleaseProtocol') }]">
            <template #input>
              <div class="style flex-center">
                <span
                  class="w-[64px] border-1 rounded-[8px] border-solid py-[3px] text-center text-[15px] font-bold"
                  :class="{ 'border-[#FF6600] text-[#FF6600]': state.style === 'TRC20' }"
                  @click="setStyle('TRC20')"
                >TRC20</span>
                <span
                  class="ml-[10px] w-[64px] border-1 rounded-[8px] border-solid py-[3px] text-center text-[15px] font-bold"
                  :class="{ 'border-[#FF6600] text-[#FF6600]': state.style === 'ERC20' }"
                  @click="setStyle('ERC20')"
                >ERC20</span>
              </div>
            </template>
          </van-field>
          <van-field
            v-model="state.wallet"
            name="wallet"
            :label="t('my.cryptoAddress')"
            required
            :placeholder="t('my.pleaseCryptoAddress')"
            :rules="[{ required: true, message: t('my.pleaseCryptoAddress') }]"
          />

          <van-field
            v-model="state.trade_password"
            :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'"
            name="trade_password"
            :label="t('my.tradePassword')"
            required
            :placeholder="t('my.pleaseTradePwd')"
            maxlength="6"
            :rules="[{ required: true, message: t('my.pleaseTradePwd') }, { pattern: /^\d{6}$/, message: t('my.tradePwdRule') }]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </van-cell-group>
        <div class="mt-[20px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block type="primary" native-type="submit">
              {{ t('common.submit') }}
            </van-button>
          </div>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.add-page {
  min-height: 100%;
  background: #FFF7F0;
}

.form-group {
  overflow: hidden;
  border-radius: 12px;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF6600 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }

  .van-field__right-icon {
    i {
      font-size: 20px;
    }
  }
}
.style {
  span {
    background-size: 22px 15px;
    background-repeat: no-repeat;
    background-position: bottom right;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
