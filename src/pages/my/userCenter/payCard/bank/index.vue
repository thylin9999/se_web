<script setup lang="ts">
import { showSuccessToast } from 'vant'

const router = useRouter()
const user = useUserStore()
const state = reactive({
  card_name: user.userInfo.real_name,
  card_number: '',
  start_bank: '',
  province: '',
  city: '',
  branch_name: '',
  trade_password: '',
  passwordStatus: false,
})

function toPage(path: string) {
  router.push(path)
}
async function onSubmit(values: any) {
  console.log('submit', values)
  const res = await addCard({
    card_name: values.card_name,
    card_number: values.card_number,
    start_bank: values.start_bank,
    province: values.province,
    city: values.city,
    branch_name: values.branch_name,
    trade_password: values.trade_password,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)
    toPage('/my/userCenter/payCard?id=0')
  }
}
</script>

<template>
  <div class="h-full w-full" style="padding-top: 50px">
    <NavBar title="銀行カードを追加する" />
    <div class="w-full bg-white p-[15px]">
      <van-form label-width="80" @submit="onSubmit">
        <van-cell-group>
          <van-field
            v-model="state.card_name" name="card_name" label="口座名義" required placeholder="カードの名前を入力してください"
            :rules="[{ required: true, message: '名前を入力してください' }]"
          />
          <van-field
            v-model="state.card_number" name="card_number" label="口座番号" required placeholder="銀行カード番号を入力してください"
            :rules="[{ required: true, message: 'カード番号を入力してください' }]"
          />
          <van-field
            v-model="state.start_bank" name="start_bank" label="銀行名" required placeholder="銀行名を入力してください"
            :rules="[{ required: true, message: '銀行名を入力してください' }]"
          />
          <van-field v-model="state.province" name="province" label="支店番号" required placeholder="都道府県を入力してください"
                     :rules="[{ required: true, message: '口座開設の都道府県を入力してください' }]"
          />
          <van-field v-model="state.city" name="city" label="取引種類" required placeholder="市町村を入力してください"
                     :rules="[{ required: true, message: '口座開設の市町村を入力してください' }]"
          />
          <van-field v-model="state.branch_name" name="branch_name" required label="支店名" placeholder="支店名を入力してください"
                     :rules="[{ required: true, message: '支店名を入力してください' }]"
          />
          <van-field
            v-model="state.trade_password" :right-icon="!state.passwordStatus ? 'closed-eye' : 'eye-o'"
            :type="!state.passwordStatus ? 'password' : 'text'" name="trade_password" label="取引パスワード" required
            placeholder="取引パスワードを入力してください" maxlength="6"
            :rules="[{ required: true, message: '取引パスワードを入力してください' }, { pattern: /^\d{6}$/, message: '6桁の数字の取引パスワードを入力してください' }]"
            @click-right-icon="state.passwordStatus = !state.passwordStatus"
          />
        </van-cell-group>
        <div class="mt-[20px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block color="#269E89" class="!text-[15px]" native-type="submit">
              提出する
            </van-button>
          </div>
        </div>
      </van-form>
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
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
