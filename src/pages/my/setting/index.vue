<script setup lang="ts">
import { showConfirmDialog, showSuccessToast } from 'vant'
import type { AppLocale } from '~/locales'

const { t } = useI18n()
const common = useCommonStore()
const localeStore = useLocaleStore()
const router = useRouter()

const showLangPicker = ref(false)

const langOptions = computed(() => [
  { value: 'zh-TW' as AppLocale, label: t('setting.langZhTW') },
  { value: 'zh-CN' as AppLocale, label: t('setting.langZhCN') },
])

function toPage(path: string) {
  router.push(path)
}

function clearCache() {
  showConfirmDialog({
    title: t('common.tip'),
    message: t('setting.clearCacheConfirm'),
    className: 'app-dialog',
    confirmButtonText: t('common.confirm'),
  }).then(() => {
    common.setInitLoad(true)
  })
}

function onPickLanguage(locale: AppLocale) {
  localeStore.setLocale(locale)
  showLangPicker.value = false
}

async function fetchUserLoginOut() {
  const res = await userLoginOut()
  if (res.code === 200) {
    showSuccessToast(res.msg)
    userToken.clearToken()
    toPage('/')
  }
}
</script>

<template>
  <div class="setting-page w-full">
    <NavBar :title="t('setting.title')" />
    <div class="w-full px-[16px] pt-[12px]">
      <van-cell-group class="setting-group">
        <van-cell
          :title="t('setting.language')"
          is-link
          :value="localeStore.localeLabel"
          @click="showLangPicker = true"
        />
        <van-cell
          :title="t('setting.clearCache')"
          is-link
          :value="t('setting.clearCache')"
          @click="clearCache()"
        />
        <van-cell :title="t('setting.version')" value="v12.06" />
      </van-cell-group>
    </div>
    <div class="mt-[60px] w-full flex-center">
      <div class="w-[300px]">
        <van-button class="withdraw-btn" round block type="primary" native-type="submit" @click="fetchUserLoginOut">
          {{ t('common.logout') }}
        </van-button>
      </div>
    </div>

    <van-popup v-model:show="showLangPicker" round position="bottom" safe-area-inset-bottom>
      <div class="lang-picker">
        <p class="lang-picker__title">
          {{ t('setting.chooseLanguage') }}
        </p>
        <van-cell-group inset>
          <van-cell
            v-for="item in langOptions"
            :key="item.value"
            :title="item.label"
            clickable
            :class="{ 'lang-picker__active': localeStore.locale === item.value }"
            @click="onPickLanguage(item.value)"
          />
        </van-cell-group>
      </div>
    </van-popup>
  </div>
</template>

<style scoped lang="scss">
.setting-page {
  min-height: 100%;
  background: #FFF7F0;
}

.setting-group {
  overflow: hidden;
  border-radius: 12px;
}

.withdraw-btn {
  background-color: #FF6600 !important;
  color: #fff !important;
  border: none;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF6600 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }

  .van-cell__value {
    color: #FF6600;
  }

  .van-cell__right-icon {
    color: #FF6600;
  }

}

.lang-picker {
  padding: 16px 0 24px;

  &__title {
    margin: 0 0 12px;
    font-size: 16px;
    font-weight: 600;
    text-align: center;
    color: #222;
  }

  &__active :deep(.van-cell__title) {
    color: #ff6600;
    font-weight: 600;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
