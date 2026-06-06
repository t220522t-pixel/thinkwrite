import { X, Check, Lock } from 'lucide-react'

const FEATURES_FREE = [
  'PREP型で毎週書く',
  '信頼性チェック（必須）',
  'ソクラテス式の問いかけ',
  '連続記録・バッジ',
]

const FEATURES_PREMIUM = [
  'すべての型（5種類）',
  '成長レポート',
  '書いた文章の一覧・検索',
  '問いかけの回数無制限',
  '知識グラフ（近日公開）',
]

export default function PaywallModal({ onClose, onUpgrade }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 fade-in">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-ink-400 mb-1">プレミアムプラン</div>
            <h2 className="text-2xl font-serif text-ink-900">すべての型を解放する</h2>
          </div>
          <button onClick={onClose} className="text-ink-400 hover:text-ink-700 transition-colors mt-1">
            <X size={20} />
          </button>
        </div>

        <div className="flex gap-4 mb-6">
          {/* Free */}
          <div className="flex-1 border border-ink-200 rounded-xl p-4">
            <div className="text-sm font-medium text-ink-500 mb-1">無料</div>
            <div className="text-2xl font-serif text-ink-900 mb-3">¥0</div>
            <ul className="space-y-2">
              {FEATURES_FREE.map(f => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink-700">
                  <Check size={14} className="text-ink-400 mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Premium */}
          <div className="flex-1 border-2 border-ink-800 rounded-xl p-4 bg-ink-900 text-white relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-ink-800 text-white text-xs px-3 py-0.5 rounded-full font-medium">おすすめ</div>
            <div className="text-sm font-medium text-ink-300 mb-1">プレミアム</div>
            <div className="text-2xl font-serif mb-0.5">¥480<span className="text-sm font-sans font-normal text-ink-300">/月</span></div>
            <div className="text-xs text-ink-400 mb-3">いつでも解約できます</div>
            <ul className="space-y-2">
              {FEATURES_PREMIUM.map(f => (
                <li key={f} className="flex items-start gap-2 text-sm text-white/90">
                  <Check size={14} className="text-white mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          onClick={onUpgrade}
          className="w-full bg-ink-800 text-white py-3 rounded-xl font-medium hover:bg-ink-700 transition-colors mb-2"
        >
          月480円でプレミアムを始める
        </button>
        <p className="text-center text-xs text-ink-400">
          学割価格 · クレジットカード · いつでも解約可
        </p>

        <div className="mt-4 p-3 bg-ink-50 rounded-lg">
          <p className="text-xs text-ink-500 text-center">
            ⚠️ 現在デモ版です。課金は実際には発生しません。
          </p>
        </div>
      </div>
    </div>
  )
}
