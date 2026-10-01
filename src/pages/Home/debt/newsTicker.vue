<script setup lang="ts">
const { t } = useI18n()
const noticeText = ref(t('home.noticeDefault'))

async function fetchGetNotice() {
  try {
    const res = await getNotice()
    if (res.code === 200 && res.data?.data?.length) {
      noticeText.value = res.data.data
        .map((item: any) => item.content?.replace(/<[^>]+>/g, '') || '')
        .filter(Boolean)
        .join('　')
    }
  }
  catch {
    // keep fallback text
  }
}

onMounted(() => {
  fetchGetNotice()
})
</script>

<template>
  <div class="news-ticker">
    <div class="news-ticker__tag">
      {{ t('home.latestFlash') }}
    </div>
    <div class="news-ticker__icon">
      <div i-carbon:bullhorn class="text-[14px] text-[#FF6600]"></div>
    </div>
    <van-notice-bar
      class="news-ticker__bar"
      :text="noticeText"
      scrollable
      background="transparent"
      color="#666"
    />
  </div>
</template>

<style scoped lang="scss">
.news-ticker {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 15px 0;
  padding: 7px 10px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);

  &__tag {
    flex-shrink: 0;
    padding: 2px 8px;
    font-size: 11px;
    font-weight: 600;
    color: #ff6600;
    background: #fff7f0;
    border-radius: 4px;
  }

  &__icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    background: #fff7f0;
    border-radius: 50%;
  }

  &__bar {
    flex: 1;
    min-width: 0;
    height: 22px;
    padding: 0;

    :deep(.van-notice-bar__wrap) {
      height: 22px;
    }

    :deep(.van-notice-bar__content) {
      font-size: 12px;
      line-height: 22px;
    }
  }
}
</style>
