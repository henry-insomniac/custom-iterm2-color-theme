'use client'

import { ColorConfig } from '../app/page'

interface ExportButtonProps {
  colors: ColorConfig
  themeName: string
}

export function ExportButton({ colors, themeName }: ExportButtonProps) {
  // 将 hex 颜色转换为 0-1 的 RGB 值
  const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? [
          parseInt(result[1], 16) / 255,
          parseInt(result[2], 16) / 255,
          parseInt(result[3], 16) / 255,
        ]
      : [0, 0, 0]
  }

  // 生成颜色字典的 XML
  const generateColorDict = (key: string, hex: string): string => {
    const [r, g, b] = hexToRgb(hex)
    return `\t<key>${key}</key>
\t<dict>
\t\t<key>Alpha Component</key>
\t\t<real>1</real>
\t\t<key>Blue Component</key>
\t\t<real>${b}</real>
\t\t<key>Color Space</key>
\t\t<string>Calibrated</string>
\t\t<key>Green Component</key>
\t\t<real>${g}</real>
\t\t<key>Red Component</key>
\t\t<real>${r}</real>
\t</dict>`
  }

  // 生成完整的 .itermcolors XML 内容
  const generateItermColors = (): string => {
    const colorMappings = [
      ['Ansi 0 Color', colors.ansi0],
      ['Ansi 1 Color', colors.ansi1],
      ['Ansi 2 Color', colors.ansi2],
      ['Ansi 3 Color', colors.ansi3],
      ['Ansi 4 Color', colors.ansi4],
      ['Ansi 5 Color', colors.ansi5],
      ['Ansi 6 Color', colors.ansi6],
      ['Ansi 7 Color', colors.ansi7],
      ['Ansi 8 Color', colors.ansi8],
      ['Ansi 9 Color', colors.ansi9],
      ['Ansi 10 Color', colors.ansi10],
      ['Ansi 11 Color', colors.ansi11],
      ['Ansi 12 Color', colors.ansi12],
      ['Ansi 13 Color', colors.ansi13],
      ['Ansi 14 Color', colors.ansi14],
      ['Ansi 15 Color', colors.ansi15],
      ['Background Color', colors.background],
      ['Bold Color', colors.bold],
      ['Cursor Color', colors.cursor],
      ['Cursor Text Color', colors.cursorText],
      ['Foreground Color', colors.foreground],
      ['Link Color', colors.link],
      ['Selected Text Color', colors.selectedText],
      ['Selection Color', colors.selection],
      ['Badge Color', colors.badge],
    ] as const

    const colorDicts = colorMappings
      .map(([key, value]) => generateColorDict(key, value))
      .join('\n')

    return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
${colorDicts}
</dict>
</plist>`
  }

  // 下载文件
  const downloadTheme = () => {
    const content = generateItermColors()
    const blob = new Blob([content], { type: 'application/xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${themeName.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '_')}.itermcolors`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // 复制到剪贴板
  const copyToClipboard = async () => {
    const content = generateItermColors()
    try {
      await navigator.clipboard.writeText(content)
      alert('主题内容已复制到剪贴板!')
    } catch (err) {
      console.error('复制失败:', err)
      alert('复制失败，请手动复制')
    }
  }

  // 生成配置 JSON
  const generateConfigJson = (): string => {
    return JSON.stringify(colors, null, 2)
  }

  const downloadConfig = () => {
    const content = generateConfigJson()
    const blob = new Blob([content], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${themeName.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '_')}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-6">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        导出主题
      </h3>
      
      <div className="space-y-4">
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
          <h4 className="font-medium text-slate-800 dark:text-slate-200 mb-2">
            📥 iTerm2 主题文件
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
            下载 .itermcolors 文件，可直接导入 iTerm2
          </p>
          <div className="flex space-x-3">
            <button
              onClick={downloadTheme}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
            >
              下载主题
            </button>
            <button
              onClick={copyToClipboard}
              className="px-4 py-2 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              复制
            </button>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
          <h4 className="font-medium text-slate-800 dark:text-slate-200 mb-2">
            ⚙️ 配置文件
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
            保存当前颜色配置为 JSON 格式，便于后续编辑
          </p>
          <button
            onClick={downloadConfig}
            className="w-full bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
          >
            下载配置
          </button>
        </div>

        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
          <h4 className="font-medium text-slate-800 dark:text-slate-200 mb-2">
            📖 使用说明
          </h4>
          <div className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
            <p>1. 下载 .itermcolors 文件到本地</p>
            <p>2. 打开 iTerm2 → Preferences → Profiles → Colors</p>
            <p>3. 点击右下角 Color Presets → Import</p>
            <p>4. 选择下载的主题文件导入</p>
            <p>5. 在 Color Presets 中选择刚导入的主题</p>
          </div>
        </div>
      </div>
    </div>
  )
}