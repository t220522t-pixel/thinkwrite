import { X, Copy, Check } from 'lucide-react'
import { useState } from 'react'

export default function ShareModal({ streak, totalSessions, onClose }) {
  const [copied, setCopied] = useState(false)

  const text = `🔥${streak}週連続　自分の頭で考えて、${totalSessions}本書きました。\n\n#ThinkWrite #考える力を育てる\nhttps://thinkwrite.app`

  function copyText() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function shareToX() {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 fade-in">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-serif text-ink-900">今週の頑張りをシェア</h2>
          <button onClick={onClose} className="text-ink-400 hover:text-ink-700">
            <X size={20} />
          </button>
        </div>

        {/* Share card preview */}
        <div className="rounded-xl bg-gradient-to-br from-ink-800 to-ink-600 text-white p-5 mb-4">
          <div className="text-3xl mb-2">🔥</div>
          <div className="text-2xl font-serif mb-1">{streak}週連続</div>
          <div className="text-white/70 text-sm mb-3">自分の頭で考えて</div>
          <div className="text-xl font-serif">{totalSessions}本書きました</div>
          <div className="mt-3 text-white/40 text-xs">ThinkWrite</div>
        </div>

        <p className="text-xs text-ink-400 mb-4 text-center">
          ※ 書いた内容はシェアされません。実績だけ。
        </p>

        <div className="flex gap-2">
          <button
            onClick={shareToX}
            className="flex-1 bg-black text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            𝕏 でシェア
          </button>
          <button
            onClick={copyText}
            className="flex items-center gap-1.5 border border-ink-200 text-ink-700 px-4 py-2.5 rounded-lg text-sm hover:bg-ink-50 transition-colors"
          >
            {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
            {copied ? 'コピー済' : 'コピー'}
          </button>
        </div>
      </div>
    </div>
  )
}
