<script setup lang="ts">
import dayjs from 'dayjs'
import echarts from '~/utils/charts'
const { t, locale } = useI18n()

const props = withDefaults(defineProps<{
  height?: number
}>(), {
  height: 300,
})

interface ChartPoint {
  label: string
  value: number
}

let chart: echarts.ECharts | null = null
const chartRef = ref<HTMLElement>()

function generateData(): ChartPoint[] {
  const points: ChartPoint[] = []
  let price = 5280 + Math.random() * 120

  for (let i = 49; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day')
    const wave = Math.sin(i / 6) * 160
    const drift = Math.cos(i / 11) * 90
    const noise = (Math.random() - 0.5) * 140
    price += wave * 0.08 + drift * 0.05 + noise
    price = Math.max(4680, Math.min(6120, price))

    points.push({
      label: date.format('MM/DD'),
      value: Number(price.toFixed(2)),
    })
  }

  return points
}

const chartData = generateData()
const latest = chartData[chartData.length - 1]?.value ?? 0
const previous = chartData[chartData.length - 2]?.value ?? latest
const change = latest - previous
const changeRate = previous ? (change / previous) * 100 : 0
const highest = Math.max(...chartData.map(item => item.value))
const lowest = Math.min(...chartData.map(item => item.value))

function buildOption() {
  return {
    animationDuration: 1200,
    animationEasing: 'cubicOut',
    grid: {
      left: 8,
      right: 12,
      bottom: 8,
      top: 12,
      containLabel: true,
    },
    dataZoom: [{
      type: 'inside',
      throttle: 50,
      minValueSpan: 8,
      start: 55,
      end: 100,
      zoomLock: false,
    }],
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: chartData.map(item => item.label),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#AAA',
        fontSize: 11,
        margin: 12,
        interval: 4,
      },
    },
    yAxis: {
      type: 'value',
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      splitNumber: 4,
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 102, 0, 0.08)',
          type: 'dashed',
        },
      },
      axisLabel: {
        color: '#BBB',
        fontSize: 11,
        formatter: (value: number) => `${Math.round(value)}`,
      },
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.96)',
      borderColor: 'rgba(255, 136, 68, 0.35)',
      borderWidth: 1,
      borderRadius: 10,
      padding: [10, 12],
      textStyle: {
        color: '#666',
        fontSize: 12,
      },
      extraCssText: 'box-shadow:0 8px 20px rgba(255,102,0,0.12);',
      axisPointer: {
        type: 'cross',
        crossStyle: {
          color: 'rgba(255, 136, 68, 0.35)',
        },
        lineStyle: {
          color: 'rgba(255, 136, 68, 0.45)',
          type: 'dashed',
        },
      },
      formatter(params: any) {
        const item = params?.[0]
        if (!item)
          return ''
        const idx = item.dataIndex
        const prev = chartData[idx - 1]?.value
        const diff = prev != null ? item.data - prev : 0
        const rate = prev ? ((diff / prev) * 100).toFixed(2) : '0.00'
        const diffColor = diff >= 0 ? '#00B578' : '#FF6B4A'
        const diffText = diff >= 0 ? `+${diff.toFixed(2)}` : diff.toFixed(2)
        return `
          <div style="font-weight:600;color:#333;margin-bottom:6px;">${item.axisValue}</div>
          <div style="color:#FF6600;font-size:16px;font-weight:700;">${Number(item.data).toFixed(2)}</div>
          <div style="margin-top:4px;color:${diffColor};font-size:12px;">${diffText} (${rate}%)</div>
        `
      },
    },
    series: [
      {
        name: t('market.index'),
        type: 'line',
        smooth: 0.42,
        symbol: 'circle',
        showSymbol: false,
        symbolSize: 7,
        data: chartData.map(item => item.value),
        lineStyle: {
          width: 3,
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: '#FFB380' },
              { offset: 0.5, color: '#FF8844' },
              { offset: 1, color: '#FF6600' },
            ],
          },
          shadowColor: 'rgba(255, 102, 0, 0.25)',
          shadowBlur: 8,
          shadowOffsetY: 4,
        },
        itemStyle: {
          color: '#FF6600',
          borderColor: '#fff',
          borderWidth: 2,
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(255, 136, 68, 0.32)' },
              { offset: 0.55, color: 'rgba(255, 153, 85, 0.12)' },
              { offset: 1, color: 'rgba(255, 102, 0, 0)' },
            ],
          },
        },
        emphasis: {
          focus: 'series',
          scale: true,
          itemStyle: {
            color: '#FF6600',
            borderColor: '#fff',
            borderWidth: 2,
            shadowColor: 'rgba(255, 102, 0, 0.35)',
            shadowBlur: 10,
          },
        },
        markPoint: {
          symbol: 'circle',
          symbolSize: 8,
          itemStyle: {
            color: '#FF6600',
            borderColor: '#fff',
            borderWidth: 2,
          },
          data: [
            { type: 'max', name: t('market.high') },
            { type: 'min', name: t('market.low') },
          ],
          label: {
            show: false,
          },
        },
      },
    ],
  }
}

function initChart() {
  if (!chartRef.value)
    return

  chart?.dispose()
  chart = echarts.init(chartRef.value)
  chart.setOption(buildOption())
}

function handleResize() {
  chart?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})
watch(locale, () => {
  chart?.setOption(buildOption())
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chart?.dispose()
  chart = null
})
</script>

<template>
  <div class="chart-panel w-full">
    <div class="chart-stats">
      <div class="chart-stats__main">
        <p class="chart-stats__label">
          {{ t('market.latestIndex') }}
        </p>
        <p class="chart-stats__value">
          {{ latest.toFixed(2) }}
        </p>
      </div>
      <div class="chart-stats__side">
        <div class="chart-stats__item">
          <span class="chart-stats__item-label">{{ t('market.dayChange') }}</span>
          <span
            class="chart-stats__item-value"
            :class="change >= 0 ? 'is-up' : 'is-down'"
          >
            {{ change >= 0 ? '+' : '' }}{{ change.toFixed(2) }}
          </span>
        </div>
        <div class="chart-stats__item">
          <span class="chart-stats__item-label">{{ t('market.changePct') }}</span>
          <span
            class="chart-stats__item-value"
            :class="changeRate >= 0 ? 'is-up' : 'is-down'"
          >
            {{ changeRate >= 0 ? '+' : '' }}{{ changeRate.toFixed(2) }}%
          </span>
        </div>
      </div>
    </div>

    <div class="chart-range">
      <span>{{ t('market.high') }} {{ highest.toFixed(2) }}</span>
      <span>{{ t('market.low') }} {{ lowest.toFixed(2) }}</span>
    </div>

    <div
      ref="chartRef"
      class="chart-canvas w-full overflow-hidden"
      :style="{ height: `${height}px` }"
    ></div>
  </div>
</template>

<style scoped lang="scss">
.chart-panel {
  padding: 4px 2px 0;
}

.chart-stats {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;

  &__label {
    font-size: 12px;
    color: #999;
  }

  &__value {
    margin-top: 4px;
    font-size: 28px;
    font-weight: 700;
    line-height: 1;
    color: #FF6600;
  }

  &__side {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 108px;
  }

  &__item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 6px 10px;
    border-radius: 8px;
    background: #FFF7F0;
  }

  &__item-label {
    font-size: 12px;
    color: #999;
  }

  &__item-value {
    font-size: 13px;
    font-weight: 600;

    &.is-up {
      color: #00B578;
    }

    &.is-down {
      color: #FF6B4A;
    }
  }
}

.chart-range {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 11px;
  color: #BBB;
}

.chart-canvas {
  border-radius: 12px;
  background: linear-gradient(180deg, #FFFAF5 0%, #FFF 100%);
}
</style>
