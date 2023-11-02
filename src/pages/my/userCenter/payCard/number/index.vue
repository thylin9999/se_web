<script setup lang="ts">
import { showSuccessToast } from 'vant'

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
</script>

<template>
  <div class="h-full w-full">
    <NavBar title="仮想通貨ウォレットの追加" />
    <div class="w-full">
      <van-form @submit="onSubmit">
        <van-cell-group>
          <van-field
              style="padding-top: 50px;"
            v-model="state.remark" name="remark" label="エイリアス" required placeholder="別名を入力してください"
            :rules="[{ required: true, message: '別名を入力してください' }]"
          />

          <van-field label="仮想通貨プロトコル" required name="style" :rules="[{ required: true, message: '仮想通貨プロトコルを選択してください' }]">
            <template #input>
              <van-radio-group v-model="state.style" direction="horizontal">
                <van-radio name="TRC20">
                  TRC20
                </van-radio>
                <van-radio name="ERC20">
                  ERC20
                </van-radio>
              </van-radio-group>
            </template>
          </van-field>
          <van-field
            v-model="state.wallet" name="wallet" label="仮想通貨アドレス" required placeholder="仮想通貨アドレスを入力してください"
            :rules="[{ required: true, message: '仮想通貨アドレスを入力してください' }]"
          />

          <van-field
            v-model="state.trade_password" :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" name="trade_password" required
            label="取引パスワード" placeholder="取引パスワードを入力してください" maxlength="6"
            :rules="[{ required: true, message: '取引パスワードを入力してください' }, { pattern: /^\d{6}$/, message: '6桁の数字の取引パスワードを入力してください' }]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </van-cell-group>
        <div class="mt-[20px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block color="#269E89" class="!text-[15px]" native-type="submit">
              追加を確認
            </van-button>
          </div>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep() {
  .van-field__right-icon {
    i {
      font-size: 20px;
    }
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
