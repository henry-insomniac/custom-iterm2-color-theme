'use client'

import { useState } from 'react'
import { ColorPicker } from '../components/ColorPicker'
import { ThemePreview } from '../components/ThemePreview'
import { ExportButton } from '../components/ExportButton'
import { PresetSelector } from '../components/PresetSelector'

export interface ColorConfig {
  // ANSI 基础颜色
  ansi0: string   // 黑色
  ansi1: string   // 红色
  ansi2: string   // 绿色
  ansi3: string   // 黄色
  ansi4: string   // 蓝色
  ansi5: string   // 洋红
  ansi6: string   // 青色
  ansi7: string   // 白色
  ansi8: string   // 明亮黑色
  ansi9: string   // 明亮红色
  ansi10: string  // 明亮绿色
  ansi11: string  // 明亮黄色
  ansi12: string  // 明亮蓝色
  ansi13: string  // 明亮洋红
  ansi14: string  // 明亮青色
  ansi15: string  // 明亮白色
  
  // 特殊颜色
  background: string      // 背景色
  foreground: string      // 前景色
  bold: string           // 粗体色
  cursor: string         // 光标色
  cursorText: string     // 光标文字色
  selection: string      // 选择背景色
  selectedText: string   // 选择文字色
  link: string          // 链接色
  badge: string         // 标签色
}

const defaultColors: ColorConfig = {
  ansi0: '#282c34',   // 黑色
  ansi1: '#e06c75',   // 红色
  ansi2: '#98c379',   // 绿色
  ansi3: '#e5c07b',   // 黄色
  ansi4: '#61afef',   // 蓝色
  ansi5: '#c678dd',   // 洋红
  ansi6: '#56b6c2',   // 青色
  ansi7: '#dcdfe4',   // 白色
  ansi8: '#5c6370',   // 明亮黑色
  ansi9: '#e06c75',   // 明亮红色
  ansi10: '#98c379',  // 明亮绿色
  ansi11: '#e5c07b',  // 明亮黄色
  ansi12: '#61afef',  // 明亮蓝色
  ansi13: '#c678dd',  // 明亮洋红
  ansi14: '#56b6c2',  // 明亮青色
  ansi15: '#ffffff',  // 明亮白色
  background: '#282c34',
  foreground: '#dcdfe4',
  bold: '#ffffff',
  cursor: '#61afef',
  cursorText: '#282c34',
  selection: '#3e4451',
  selectedText: '#dcdfe4',
  link: '#56b6c2',
  badge: '#e06c75'
}

export default function Home() {
  const [colors, setColors] = useState<ColorConfig>(defaultColors)
  const [themeName, setThemeName] = useState('自定义主题')

  const updateColor = (key: keyof ColorConfig, value: string) => {
    setColors(prev => ({ ...prev, [key]: value }))
  }

  const loadPreset = (preset: ColorConfig) => {
    setColors(preset)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            iTerm2 主题生成器
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            可视化创建和定制你的 iTerm2 颜色主题
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* 左侧配置面板 */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-6">
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                主题名称
              </label>
              <input
                type="text"
                value={themeName}
                onChange={(e) => setThemeName(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="输入主题名称..."
              />
            </div>

            <PresetSelector onLoadPreset={loadPreset} />
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  特殊颜色配置
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <ColorPicker
                    label="背景色"
                    value={colors.background}
                    onChange={(value) => updateColor('background', value)}
                  />
                  <ColorPicker
                    label="文字色"
                    value={colors.foreground}
                    onChange={(value) => updateColor('foreground', value)}
                  />
                  <ColorPicker
                    label="光标色"
                    value={colors.cursor}
                    onChange={(value) => updateColor('cursor', value)}
                  />
                  <ColorPicker
                    label="选择背景"
                    value={colors.selection}
                    onChange={(value) => updateColor('selection', value)}
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  ANSI 基础色 (0-7)
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <ColorPicker label="黑色 (0)" value={colors.ansi0} onChange={(value) => updateColor('ansi0', value)} />
                  <ColorPicker label="红色 (1)" value={colors.ansi1} onChange={(value) => updateColor('ansi1', value)} />
                  <ColorPicker label="绿色 (2)" value={colors.ansi2} onChange={(value) => updateColor('ansi2', value)} />
                  <ColorPicker label="黄色 (3)" value={colors.ansi3} onChange={(value) => updateColor('ansi3', value)} />
                  <ColorPicker label="蓝色 (4)" value={colors.ansi4} onChange={(value) => updateColor('ansi4', value)} />
                  <ColorPicker label="洋红 (5)" value={colors.ansi5} onChange={(value) => updateColor('ansi5', value)} />
                  <ColorPicker label="青色 (6)" value={colors.ansi6} onChange={(value) => updateColor('ansi6', value)} />
                  <ColorPicker label="白色 (7)" value={colors.ansi7} onChange={(value) => updateColor('ansi7', value)} />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  ANSI 明亮色 (8-15)
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <ColorPicker label="明亮黑 (8)" value={colors.ansi8} onChange={(value) => updateColor('ansi8', value)} />
                  <ColorPicker label="明亮红 (9)" value={colors.ansi9} onChange={(value) => updateColor('ansi9', value)} />
                  <ColorPicker label="明亮绿 (10)" value={colors.ansi10} onChange={(value) => updateColor('ansi10', value)} />
                  <ColorPicker label="明亮黄 (11)" value={colors.ansi11} onChange={(value) => updateColor('ansi11', value)} />
                  <ColorPicker label="明亮蓝 (12)" value={colors.ansi12} onChange={(value) => updateColor('ansi12', value)} />
                  <ColorPicker label="明亮洋红 (13)" value={colors.ansi13} onChange={(value) => updateColor('ansi13', value)} />
                  <ColorPicker label="明亮青 (14)" value={colors.ansi14} onChange={(value) => updateColor('ansi14', value)} />
                  <ColorPicker label="明亮白 (15)" value={colors.ansi15} onChange={(value) => updateColor('ansi15', value)} />
                </div>
              </div>
            </div>
          </div>

          {/* 右侧预览和导出 */}
          <div className="space-y-6">
            <ThemePreview colors={colors} />
            <ExportButton colors={colors} themeName={themeName} />
          </div>
        </div>
      </div>
    </div>
  )
}