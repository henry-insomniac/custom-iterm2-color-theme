'use client'

import { ColorConfig } from '../app/page'

interface ThemePreviewProps {
  colors: ColorConfig
}

export function ThemePreview({ colors }: ThemePreviewProps) {
  const sampleText = `Last login: Tue Sep  3 10:30:15 on ttys000
\x1b[32m➜\x1b[0m  \x1b[36m~\x1b[0m git status
On branch main
Your branch is up to date with 'origin/main'.

Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

        \x1b[32mmodified:   package.json\x1b[0m

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

        \x1b[31mmodified:   README.md\x1b[0m

\x1b[32m➜\x1b[0m  \x1b[36m~\x1b[0m npm test
\x1b[33m> myproject@1.0.0 test\x1b[0m
\x1b[33m> jest\x1b[0m

 PASS  ./sum.test.js
 \x1b[32m✓\x1b[0m Sum function works correctly

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        0.5 s

\x1b[32m➜\x1b[0m  \x1b[36m~\x1b[0m`

  const renderColoredText = (text: string) => {
    return text
      .replace(/\x1b\[32m(.*?)\x1b\[0m/g, `<span style="color: ${colors.ansi2}">$1</span>`)
      .replace(/\x1b\[36m(.*?)\x1b\[0m/g, `<span style="color: ${colors.ansi6}">$1</span>`)
      .replace(/\x1b\[31m(.*?)\x1b\[0m/g, `<span style="color: ${colors.ansi1}">$1</span>`)
      .replace(/\x1b\[33m(.*?)\x1b\[0m/g, `<span style="color: ${colors.ansi3}">$1</span>`)
  }

  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-6">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        主题预览
      </h3>
      
      {/* 终端预览窗口 */}
      <div className="rounded-lg overflow-hidden shadow-lg">
        <div className="bg-slate-300 dark:bg-slate-600 px-4 py-2 flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-sm text-slate-600 dark:text-slate-300 font-medium">
            Terminal
          </span>
        </div>
        
        <div
          className="p-4 font-mono text-sm leading-relaxed h-96 overflow-y-auto"
          style={{
            backgroundColor: colors.background,
            color: colors.foreground
          }}
        >
          <div
            dangerouslySetInnerHTML={{
              __html: renderColoredText(sampleText).replace(/\n/g, '<br/>')
            }}
          />
          <div className="flex items-center">
            <span style={{ color: colors.ansi2 }}>➜</span>
            <span className="ml-2" style={{ color: colors.ansi6 }}>~</span>
            <span 
              className="ml-2 animate-pulse"
              style={{ 
                backgroundColor: colors.cursor,
                color: colors.cursorText 
              }}
            >
              ▋
            </span>
          </div>
        </div>
      </div>

      {/* 调色板预览 */}
      <div className="mt-6">
        <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
          ANSI 调色板
        </h4>
        <div className="grid grid-cols-8 gap-2">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="h-8 rounded border border-slate-300 dark:border-slate-600 shadow-sm"
              style={{ backgroundColor: colors[`ansi${i}` as keyof ColorConfig] }}
              title={`ANSI ${i}`}
            />
          ))}
        </div>
      </div>

      {/* 特殊颜色预览 */}
      <div className="mt-4">
        <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
          特殊颜色
        </h4>
        <div className="grid grid-cols-4 gap-2">
          <div
            className="h-8 rounded border border-slate-300 dark:border-slate-600 shadow-sm"
            style={{ backgroundColor: colors.background }}
            title="背景色"
          />
          <div
            className="h-8 rounded border border-slate-300 dark:border-slate-600 shadow-sm"
            style={{ backgroundColor: colors.foreground }}
            title="前景色"
          />
          <div
            className="h-8 rounded border border-slate-300 dark:border-slate-600 shadow-sm"
            style={{ backgroundColor: colors.cursor }}
            title="光标色"
          />
          <div
            className="h-8 rounded border border-slate-300 dark:border-slate-600 shadow-sm"
            style={{ backgroundColor: colors.selection }}
            title="选择色"
          />
        </div>
      </div>
    </div>
  )
}