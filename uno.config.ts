import { icons as carbonIcons } from '@iconify-json/carbon'
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetUno,
  presetWebFonts,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

/** 通过 :class 动态绑定的图标，需 safelist 否则 UnoCSS 不会生成 */
const dynamicCarbonIcons = [
  'i-carbon:home',
  'i-carbon:wallet',
  'i-carbon:chat',
  'i-carbon:book',
  'i-carbon:user',
  'i-carbon:currency',
  'i-carbon:time',
  'i-carbon:chart-line-data',
  'i-carbon:headset',
  'i-carbon:download',
  'i-carbon:upload',
  'i-carbon:chart-bar',
  'i-carbon:password',
  'i-carbon:locked',
  'i-carbon:document',
  'i-carbon:receipt',
  'i-carbon:gift',
  'i-carbon:information-filled',
  'i-carbon:security',
  'i-carbon:chart-candlestick',
  'i-carbon:oil-field',
  'i-carbon:data-connected',
  'i-carbon:currency-dollar',
  'i-carbon:data-center',
  'i-carbon:network-3',
]

export default defineConfig({
  theme: {
    colors: {
      // 添加需要使用的颜色
      white: '#fff',
      primary: '#003087',
      accent: '#FFC20E',
      light: '#ebedf0', // border颜色
      assist1: '#333',
      assist2: '#003087',
      assist3: '#222',
      assist4: '#666',
      assist5: '#6c6c6c',
      assist6: '#5d5d5d',
      assist7: '#afafaf',
      assist8: '#9f9f9f',
      assist9: '#f5f5f5',
      dzPrimary: '#003087',
    },
    fontSize: {
      xxl: '24px',
      xl: '20px',
      lg: '18px',
      md: '16px',
      sm: '12px',
      base: '14px',
    },
    boxShadow: {
      base: '0 4px 8px 4px rgba(0,0,0,0.06)',
    },
  },
  shortcuts: [
    ['bg-center-cover', 'bg-no-repeat bg-cover bg-center'],
    ['bg-top-cover', 'bg-top bg-no-repeat bg-cover'],
    ['flex-center', 'flex justify-center items-center'],
    ['flex-evenly', 'flex justify-evenly items-center'],
    ['flex-start-center', 'flex justify-start items-center'],
    ['flex-between-center', 'flex items-center justify-between'],
    ['flex-col-center', 'flex flex-col justify-center items-center'],
    ['flex-col-top-center', 'flex flex-col justify-start items-center'],
    ['flex-col-center-start', 'flex flex-col justify-center items-start'],
    ['flex-col-center-end', 'flex flex-col justify-center items-end'],
    ['flex-start-center-warp', 'flex  justify-start items-center  flex-wrap'],
    ['img-cover', 'w-full h-full object-cover'],
    ['text-nowrap-ellipsis', 'overflow-hidden whitespace-nowrap text-ellipsis'],
    [
      'text-wrap-ellipsis',
      'overflow-hidden  text-ellipsis break-words break-all',
    ],
    ['border-b-solid', 'border-b border-solid'],
    ['absolute-row-center', 'left-[50%] transform -translate-x-1/2 absolute'],
  ],
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      warn: true,
      collections: {
        carbon: () => carbonIcons,
      },
    }),
    presetTypography(),
    presetWebFonts({
      fonts: {
        sans: 'DM Sans',
        serif: 'DM Serif Display',
        mono: 'DM Mono',
      },
    }),
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
  safelist: ['prose', 'm-auto', 'text-left', ...dynamicCarbonIcons],
})
