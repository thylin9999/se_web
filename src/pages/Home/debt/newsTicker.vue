<script setup lang="ts">
const noticeText = ref('歡迎使用永明金融，全球金屬/外匯合約 7x24 小時 T+0 交易')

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
    <div class="news-ticker__label">
      快訊
    </div>
    <van-notice-bar
      class="news-ticker__bar"
      :text="noticeText"
      scrollable
      background="transparent"
      color="#003087"
    />
  </div>
</template>

<style scoped lang="scss">
.news-ticker {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px 16px 0;
  padding: 8px 10px 8px 8px;
  background: #fff;
  border-radius: 999px;
  box-shadow: 0 6px 16px rgba(0, 48, 135, 0.05);

  &__label {
    flex-shrink: 0;
    min-width: 42px;
    height: 24px;
    padding: 0 8px;
    color: #003087;
    font-size: 11px;
    font-weight: 800;
    line-height: 24px;
    text-align: center;
    letter-spacing: 1px;
    background: #FFC20E;
    border-radius: 999px;
  }

  &__bar {
    flex: 1;
    min-width: 0;
    height: 22px;
    padding: 0;

    :deep(.van-notice-bar__wrap) {
      height: 22px;
    }

    :deep(.van-notice-bar__left-icon) {
      display: none;
    }

    :deep(.van-notice-bar__content) {
      font-size: 12px;
      line-height: 22px;
    }
  }
}
</style>
