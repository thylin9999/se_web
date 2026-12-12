<script setup lang="ts">
const router = useRouter()

function goHome() {
  router.replace('/')
}
</script>

<template>
  <div class="maintain">
    <div class="maintain__bar">
      <span class="maintain__mark">永</span>
      <div>
        <p class="maintain__bank">
          永豐銀行
        </p>
        <p class="maintain__en">
          Bank SinoPac
        </p>
      </div>
    </div>
    <div class="maintain__panel">
      <h1>系統維護中</h1>
      <p>服務暫時無法使用，請稍後再試。</p>
      <button type="button" class="maintain__btn" @click="goHome">
        返回首頁
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.maintain {
  min-height: 100vh;
  background: #F3F4F6;

  &__bar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 20px 18px 24px;
    background: #D0121A;
    color: #fff;
  }

  &__mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    color: #D0121A;
    font-size: 20px;
    font-weight: 700;
    background: #fff;
    border-radius: 50%;
  }

  &__bank {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
  }

  &__en {
    margin: 2px 0 0;
    font-size: 11px;
    opacity: 0.85;
  }

  &__panel {
    margin: 0;
    padding: 32px 20px;
    background: #fff;
    border-top: 4px solid #1C1C1C;

    h1 {
      margin: 0;
      font-size: 22px;
      font-weight: 700;
      color: #1C1C1C;
    }

    p {
      margin: 12px 0 0;
      color: #8A8F98;
      font-size: 14px;
      line-height: 1.5;
    }
  }

  &__btn {
    width: 100%;
    margin-top: 28px;
    padding: 12px;
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    background: #D0121A;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
}
</style>
