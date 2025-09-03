'use client'

import { useState } from 'react'
import { ColorConfig } from '../app/page'

interface PresetSelectorProps {
  onLoadPreset: (preset: ColorConfig) => void
}

const presets: Record<string, ColorConfig> = {
  // === 经典主题 ===
  'One Dark': {
    ansi0: '#282c34',
    ansi1: '#e06c75',
    ansi2: '#98c379',
    ansi3: '#e5c07b',
    ansi4: '#61afef',
    ansi5: '#c678dd',
    ansi6: '#56b6c2',
    ansi7: '#dcdfe4',
    ansi8: '#5c6370',
    ansi9: '#e06c75',
    ansi10: '#98c379',
    ansi11: '#e5c07b',
    ansi12: '#61afef',
    ansi13: '#c678dd',
    ansi14: '#56b6c2',
    ansi15: '#ffffff',
    background: '#282c34',
    foreground: '#dcdfe4',
    bold: '#ffffff',
    cursor: '#61afef',
    cursorText: '#282c34',
    selection: '#3e4451',
    selectedText: '#dcdfe4',
    link: '#56b6c2',
    badge: '#e06c75'
  },
  'Dracula': {
    ansi0: '#000000',
    ansi1: '#ff5555',
    ansi2: '#50fa7b',
    ansi3: '#f1fa8c',
    ansi4: '#bd93f9',
    ansi5: '#ff79c6',
    ansi6: '#8be9fd',
    ansi7: '#bbbbbb',
    ansi8: '#555555',
    ansi9: '#ff5555',
    ansi10: '#50fa7b',
    ansi11: '#f1fa8c',
    ansi12: '#bd93f9',
    ansi13: '#ff79c6',
    ansi14: '#8be9fd',
    ansi15: '#ffffff',
    background: '#282a36',
    foreground: '#f8f8f2',
    bold: '#ffffff',
    cursor: '#f8f8f0',
    cursorText: '#282a36',
    selection: '#44475a',
    selectedText: '#f8f8f2',
    link: '#8be9fd',
    badge: '#ff5555'
  },
  'Nord': {
    ansi0: '#3b4252',
    ansi1: '#bf616a',
    ansi2: '#a3be8c',
    ansi3: '#ebcb8b',
    ansi4: '#81a1c1',
    ansi5: '#b48ead',
    ansi6: '#88c0d0',
    ansi7: '#e5e9f0',
    ansi8: '#4c566a',
    ansi9: '#bf616a',
    ansi10: '#a3be8c',
    ansi11: '#ebcb8b',
    ansi12: '#81a1c1',
    ansi13: '#b48ead',
    ansi14: '#8fbcbb',
    ansi15: '#eceff4',
    background: '#2e3440',
    foreground: '#d8dee9',
    bold: '#eceff4',
    cursor: '#d8dee9',
    cursorText: '#2e3440',
    selection: '#4c566a',
    selectedText: '#d8dee9',
    link: '#88c0d0',
    badge: '#bf616a'
  },
  
  // === 2024 年流行美学主题 ===
  '🌌 星空漫游': {
    ansi0: '#0f0f23',      // 深邃太空黑
    ansi1: '#ff6b9d',      // 星云粉
    ansi2: '#4ecdc4',      // 青绿极光
    ansi3: '#ffd93d',      // 金色星辰
    ansi4: '#6c5ce7',      // 紫色星河
    ansi5: '#fd79a8',      // 玫瑰星云
    ansi6: '#74b9ff',      // 冰蓝星光
    ansi7: '#ddd6fe',      // 银河尘埃
    ansi8: '#2d2d44',      // 暗灰太空
    ansi9: '#ff7675',      // 明亮红巨星
    ansi10: '#00b894',     // 翠绿极光
    ansi11: '#fdcb6e',     // 暖黄恒星
    ansi12: '#a29bfe',     // 亮紫星云
    ansi13: '#fd79a8',     // 亮玫瑰
    ansi14: '#81ecec',     // 亮青冰晶
    ansi15: '#ffffff',     // 纯白星光
    background: '#0f0f23',
    foreground: '#ddd6fe',
    bold: '#ffffff',
    cursor: '#74b9ff',
    cursorText: '#0f0f23',
    selection: '#2d2d44',
    selectedText: '#ddd6fe',
    link: '#6c5ce7',
    badge: '#ff6b9d'
  },

  '🍃 抹茶森林': {
    ansi0: '#1a2b1a',      // 深森绿
    ansi1: '#ff8a80',      // 樱花粉
    ansi2: '#7cb342',      // 抹茶绿
    ansi3: '#c0ca33',      // 柠檬绿
    ansi4: '#42a5f5',      // 清晨蓝
    ansi5: '#ab47bc',      // 紫藤花
    ansi6: '#26a69a',      // 薄荷绿
    ansi7: '#e8f5e8',      // 晨雾白
    ansi8: '#2e4830',      // 苔藓绿
    ansi9: '#ffab91',      // 明樱花
    ansi10: '#9ccc65',     // 明抹茶
    ansi11: '#d4e157',     // 明柠檬
    ansi12: '#64b5f6',     // 明清晨
    ansi13: '#ba68c8',     // 明紫藤
    ansi14: '#4db6ac',     // 明薄荷
    ansi15: '#ffffff',     // 纯白露珠
    background: '#1a2b1a',
    foreground: '#e8f5e8',
    bold: '#ffffff',
    cursor: '#7cb342',
    cursorText: '#1a2b1a',
    selection: '#2e4830',
    selectedText: '#e8f5e8',
    link: '#26a69a',
    badge: '#ff8a80'
  },

  '🌃 赛博朋克': {
    ansi0: '#0d0208',      // 网络黑
    ansi1: '#ff006e',      // 霓虹粉
    ansi2: '#00f5ff',      // 电子青
    ansi3: '#ffbe0b',      // 警告黄
    ansi4: '#8338ec',      // 数据紫
    ansi5: '#ff006e',      // 故障粉
    ansi6: '#06ffa5',      // 矩阵绿
    ansi7: '#f8f9fa',      // 代码白
    ansi8: '#343a40',      // 系统灰
    ansi9: '#ff1b8d',      // 亮霓虹
    ansi10: '#40ffef',     // 亮电青
    ansi11: '#ffd23f',     // 亮警告
    ansi12: '#a663ff',     // 亮数据
    ansi13: '#ff4081',     // 亮故障
    ansi14: '#64ffda',     // 亮矩阵
    ansi15: '#ffffff',     // 纯白光
    background: '#0d0208',
    foreground: '#f8f9fa',
    bold: '#ffffff',
    cursor: '#00f5ff',
    cursorText: '#0d0208',
    selection: '#343a40',
    selectedText: '#f8f9fa',
    link: '#8338ec',
    badge: '#ff006e'
  },

  '🌊 深海探索': {
    ansi0: '#001122',      // 深海黑
    ansi1: '#ff4757',      // 珊瑚红
    ansi2: '#2ed573',      // 海藻绿
    ansi3: '#ffa502',      // 琥珀黄
    ansi4: '#3742fa',      // 深海蓝
    ansi5: '#ef5777',      // 水母紫
    ansi6: '#1dd1a1',      // 浪花青
    ansi7: '#c7ecee',      // 泡沫白
    ansi8: '#2f3542',      // 海底灰
    ansi9: '#ff6b7a',      // 明珊瑚
    ansi10: '#7bed9f',     // 明海藻
    ansi11: '#ffa726',     // 明琥珀
    ansi12: '#5352ed',     // 明深蓝
    ansi13: '#ff6b9d',     // 明水母
    ansi14: '#70a1ff',     // 明浪花
    ansi15: '#ffffff',     // 纯白泡沫
    background: '#001122',
    foreground: '#c7ecee',
    bold: '#ffffff',
    cursor: '#1dd1a1',
    cursorText: '#001122',
    selection: '#2f3542',
    selectedText: '#c7ecee',
    link: '#3742fa',
    badge: '#ff4757'
  },

  '🌸 樱花夜想': {
    ansi0: '#1a0f1a',      // 夜樱黑
    ansi1: '#ffb3ba',      // 樱花粉
    ansi2: '#baffc9',      // 嫩叶绿
    ansi3: '#ffffba',      // 月光黄
    ansi4: '#bae1ff',      // 夜空蓝
    ansi5: '#ffd1dc',      // 花瓣粉
    ansi6: '#c7ceea',      // 薄雾紫
    ansi7: '#f5f0f5',      // 和纸白
    ansi8: '#4a3d4a',      // 枝干灰
    ansi9: '#ffccd5',      // 明樱粉
    ansi10: '#d4ffdb',     // 明嫩绿
    ansi11: '#ffffd1',     // 明月光
    ansi12: '#d1ecff',     // 明夜蓝
    ansi13: '#ffe4e1',     // 明花瓣
    ansi14: '#e6eaff',     // 明薄雾
    ansi15: '#ffffff',     // 纯白月光
    background: '#1a0f1a',
    foreground: '#f5f0f5',
    bold: '#ffffff',
    cursor: '#ffb3ba',
    cursorText: '#1a0f1a',
    selection: '#4a3d4a',
    selectedText: '#f5f0f5',
    link: '#c7ceea',
    badge: '#ffd1dc'
  },

  '🔥 烈焰余晖': {
    ansi0: '#1a0800',      // 炭火黑
    ansi1: '#ff4500',      // 烈火橙
    ansi2: '#ff6b35',      // 炽焰红
    ansi3: '#f7931e',      // 金焰黄
    ansi4: '#ff8c42',      // 余晖橙
    ansi5: '#c73e1d',      // 深火红
    ansi6: '#ffb142',      // 温暖金
    ansi7: '#fff8e7',      // 灰烬白
    ansi8: '#4d1f00',      // 焦炭灰
    ansi9: '#ff6347',      // 明烈火
    ansi10: '#ff7f50',     // 明炽焰
    ansi11: '#ffa500',     // 明金焰
    ansi12: '#ff9966',     // 明余晖
    ansi13: '#dc143c',     // 明深火
    ansi14: '#ffd700',     // 明温金
    ansi15: '#ffffff',     // 纯白火光
    background: '#1a0800',
    foreground: '#fff8e7',
    bold: '#ffffff',
    cursor: '#ff4500',
    cursorText: '#1a0800',
    selection: '#4d1f00',
    selectedText: '#fff8e7',
    link: '#f7931e',
    badge: '#c73e1d'
  },

  '🌙 暮色黄昏': {
    ansi0: '#2d1b26',      // 暮色紫
    ansi1: '#d63031',      // 夕阳红
    ansi2: '#00b894',      // 暮绿
    ansi3: '#fdcb6e',      // 余晖金
    ansi4: '#6c5ce7',      // 黄昏紫
    ansi5: '#e17055',      // 晚霞橙
    ansi6: '#74b9ff',      // 暮光蓝
    ansi7: '#f8f0e3',      // 暮云白
    ansi8: '#5d4e60',      // 暮影灰
    ansi9: '#e84393',      // 明夕阳
    ansi10: '#00cec9',     // 明暮绿
    ansi11: '#fdcb6e',     // 明余晖
    ansi12: '#a29bfe',     // 明黄昏
    ansi13: '#fd79a8',     // 明晚霞
    ansi14: '#81ecec',     // 明暮光
    ansi15: '#ffffff',     // 纯白月光
    background: '#2d1b26',
    foreground: '#f8f0e3',
    bold: '#ffffff',
    cursor: '#fdcb6e',
    cursorText: '#2d1b26',
    selection: '#5d4e60',
    selectedText: '#f8f0e3',
    link: '#6c5ce7',
    badge: '#d63031'
  },

  '❄️ 极地极光': {
    ansi0: '#0c1427',      // 极夜蓝
    ansi1: '#ff6b6b',      // 暖阳红
    ansi2: '#4ecdc4',      // 极光绿
    ansi3: '#ffe66d',      // 冰晶黄
    ansi4: '#74b9ff',      // 冰川蓝
    ansi5: '#a8e6cf',      // 极光粉
    ansi6: '#88d8c0',      // 冰海青
    ansi7: '#f0f4f8',      // 极地白
    ansi8: '#34495e',      // 冰山灰
    ansi9: '#ff7675',      // 明暖阳
    ansi10: '#00b894',     // 明极光
    ansi11: '#fdcb6e',     // 明冰晶
    ansi12: '#0984e3',     // 明冰川
    ansi13: '#fd79a8',     // 明极光粉
    ansi14: '#00cec9',     // 明冰海
    ansi15: '#ffffff',     // 纯白雪花
    background: '#0c1427',
    foreground: '#f0f4f8',
    bold: '#ffffff',
    cursor: '#4ecdc4',
    cursorText: '#0c1427',
    selection: '#34495e',
    selectedText: '#f0f4f8',
    link: '#74b9ff',
    badge: '#ff6b6b'
  }
}

export function PresetSelector({ onLoadPreset }: PresetSelectorProps) {
  const [selectedPreset, setSelectedPreset] = useState('')

  const handlePresetChange = (presetName: string) => {
    setSelectedPreset(presetName)
    if (presetName && presets[presetName]) {
      onLoadPreset(presets[presetName])
    }
  }

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        🎨 选择预设主题
      </label>
      <select
        value={selectedPreset}
        onChange={(e) => handlePresetChange(e.target.value)}
        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">选择一个预设主题...</option>
        {Object.keys(presets).map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
      
      {selectedPreset && (
        <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            ✨ 已加载 "{selectedPreset}" 主题配置
          </p>
        </div>
      )}
      
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {Object.entries(presets).map(([name, preset]) => (
          <button
            key={name}
            onClick={() => handlePresetChange(name)}
            className="p-3 border border-slate-300 dark:border-slate-600 rounded-lg hover:border-slate-400 dark:hover:border-slate-500 hover:shadow-md transition-all text-left group"
            title={`加载 ${name} 主题`}
          >
            <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
              {name}
            </div>
            <div className="flex space-x-1 mb-1">
              {[preset.background, preset.ansi1, preset.ansi2, preset.ansi4, preset.ansi6].map((color, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded border border-slate-200 dark:border-slate-600 shadow-sm"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
              点击应用主题
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}