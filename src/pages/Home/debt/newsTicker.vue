<script setup lang="ts">
const noticeText = ref('歡迎使用永豐銀行，全球金屬/外匯合約 7x24 小時 T+0 交易')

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
      最新快訊
    </div>
    <div class="news-ticker__icon">
      <div i-carbon:bullhorn class="text-[14px] text-[#D0121A]"></div>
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
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 10px 16px;
  overflow: hidden;
  background: #fff;
  border-bottom: 1px solid #EEEFF1;

  &__tag {
    flex-shrink: 0;
    padding: 2px 8px;
    font-size: 11px;
    font-weight: 600;
    color: #D0121A;
    background: #F3F4F6;
    border-radius: 4px;
  }

  &__icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    background: #F3F4F6;
    border-radius: 50%;
  }

  &__bar {
    flex: 1;
    min-width: 0;
    height: 22px;
    padding: 0;
    overflow: hidden;

    :deep(.van-notice-bar__wrap) {
      height: 22px;
      overflow: hidden;
    }

    :deep(.van-notice-bar__content) {
      font-size: 12px;
      line-height: 22px;
    }
  }
}
</style>
