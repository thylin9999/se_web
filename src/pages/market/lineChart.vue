<script setup lang="ts">
import { onMounted } from 'vue'
import dayjs from 'dayjs'
import echarts from '~/utils/charts'

interface IData {
  labels: string[]
  values: number[]
}

function generateData() {
  const data: IData = {
    labels: [],
    values: [],
  }

  const base = 5000
  const peak = 2000 // 波动幅度
  for (let i = 0; i < 50; i++) {
    const item = dayjs().subtract(i, 'day')

    // 用 sin 曲线做趋势，叠加一点随机
    const trend = Math.sin(i / 7) * peak
    const noise = Math.random() * 300 - 150 // 小随机扰动
    const value = base + trend + noise + i * 20 // 加点递增趋势

    data.labels.unshift(`${dayjs(item).date()}日`)
    data.values.unshift(Math.max(0, value)) // 避免负数
  }
  return data
}
const chartData = generateData()

function initChart() {
  const chartDom = document.getElementById('container')
  const myChart = chartDom && echarts.init(chartDom)

  const option = {
    backgroundColor: {
      type: 'linear',
      x: 0,
      y: 0,
      x2: 0,
      y2: 1,
      colorStops: [
        { offset: 0, color: '#E6F7FF' }, // 顶部淡蓝
        { offset: 1, color: '#FFFFFF' }, // 底部白
      ],
    },
    dataZoom: [{
      type: 'inside',
      throttle: 50,
      minValueSpan: 6,
      start: 0.1,
      end: 100,
      zoomLock: true,
    }],
    grid: {
      left: 20,
      right: 20,
      bottom: '12%',
      top: 30,
    },
    xAxis: {
      type: 'category',
      data: chartData.labels,
      axisLine: {
        lineStyle: { color: '#66BFFF', width: 2 },
      },
      axisTick: { show: false },
      axisLabel: { color: '#1E90FF', fontWeight: 'bold' },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: {
        lineStyle: { color: '#D6ECFF', type: 'dashed' },
      },
      axisLabel: { color: '#1E90FF' },
    },
    series: [
      {
        data: chartData.values,
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: {
          color: '#1E90FF',
          shadowColor: 'rgba(30,144,255,0.6)',
          shadowBlur: 8,
        },
        lineStyle: {
          width: 4,
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: '#4FC3F7' },
              { offset: 1, color: '#1E90FF' },
            ],
          },
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(79,195,247,0.4)' },
              { offset: 0.5, color: 'rgba(30,144,255,0.2)' },
              { offset: 1, color: 'rgba(30,144,255,0)' },
            ],
          },
        },
        emphasis: {
          scale: 1.4, // hover 时放大点
        },
        animationEasing: 'cubicOut',
        animationDuration: 2000, // 折线绘制动画
      },
    ],
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#FFFFFF',
      borderColor: '#1E90FF',
      borderWidth: 1,
      borderRadius: 10,
      padding: 12,
      textStyle: { color: '#1E90FF', fontWeight: 'bold' },
      extraCssText: 'box-shadow:0 4px 12px rgba(30,144,255,0.25);',
      axisPointer: {
        lineStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: '#4FC3F7' },
              { offset: 1, color: '#1E90FF' },
            ],
          },
          width: 2,
        },
      },
    },
  }

  if (myChart)
    myChart.setOption(option)
}

onMounted(() => {
  initChart()
})
</script>

<template>
  <div class="w-full">
    <div id="container" class="h-[260px] w-full overflow-hidden rounded-2xl shadow-md"></div>
  </div>
</template>

<style scoped></style>
