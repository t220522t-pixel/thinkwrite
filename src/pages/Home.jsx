import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Flame, Lock, ChevronRight, Share2, UserPlus, Trophy } from 'lucide-react'
import { WRITING_TYPES, BADGES, THEME_SEEDS } from '../data/types.js'
import { useStore } from '../store/useStore.js'
import PaywallModal from '../components/PaywallModal.jsx'
import ShareModal from '../components/ShareModal.jsx'

export default function Home() {
  const navigate = useNavigate()
  const { data, setPlan, wroteThisWeek } = useStore()
  const [showPaywall, setShowPaywall] = useState(false)
  const [showShare, setShowShare] = useState(false)
  const [selectedType, setSelectedType] = useState('prep')

  const streak = data.streak
  const totalSessions = data.sessions.length
  const earnedBadges = BADGES.filter(b => data.badges.includes(b.id))

  function handleTypeClick(type) {
    if (type.isPremium && data.plan === 'free') {
      setShowPaywall(true)
      return
    }
    setSelectedType(type.id)
  }

  function handleStart() {
    navigate('/session', { state: { typeId: selectedType } })
  }

  function handleUpgrade() {
    setPlan('premium')
    setShowPaywall(false)
  }

  const selectedTypeData = WRITING_TYPES.find(t => t.id === selectedType)

  return (
    <div className="min-h-screen bg-ink-50">
      {/* Header */}
      <header className="border-b border-ink-100 bg-white px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-serif text-ink-900">ThinkWrite</h1>
        <div className="flex items-center gap-2">
          {data.plan === 'premium' && (
            <span className="text-xs bg-ink-800 text-white px-2 py-0.5 rounded-full">プレミアム</span>
          )}
          <button
            onClick={() => setShowShare(true)}
            className="text-ink-400 hover:text-ink-700 transition-colors p-1"
          >
            <Share2 size={18} />
          </button>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6 space-y-5">

        {/* Streak card */}
        <div className="card fade-in">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Flame size={20} className={streak > 0 ? 'text-orange-500' : 'text-ink-300'} />
              <span className="step-header">連続記録</span>
            </div>
            {data.plan === 'free' && (
              <button
                onClick={() => setShowPaywall(true)}
                className="text-xs text-ink-400 hover:text-ink-700 flex items-center gap-1"
              >
                プレミアムを見る <ChevronRight size={12} />
              </button>
            )}
          </div>

          {streak === 0 ? (
            <p className="text-ink-500 text-sm">まだ記録がありません。最初のセッションを始めよう。</p>
          ) : (
            <div>
              <div className="text-4xl font-serif text-ink-900 mb-1">{streak}<span className="text-xl font-sans text-ink-500">週連続</span></div>
              {wroteThisWeek ? (
                <p className="text-sm text-green-700 font-medium">✓ 今週は書きました</p>
              ) : (
                <p className="text-sm text-ink-500">今週はまだ。{streak + 1}週連続にしよう。</p>
              )}
              {streak >= 2 && (
                <p className="text-xs text-ink-400 mt-1">※ 1週空いても記録は途切れません（猶予あり）</p>
              )}
            </div>
          )}

          {data.nextSeed && (
            <div className="mt-4 pt-4 border-t border-ink-100">
              <p className="text-xs text-ink-400 mb-1">前回残した問い</p>
              <p className="text-sm text-ink-700 italic">「{data.nextSeed}」</p>
              <button
                onClick={() => navigate('/session', { state: { typeId: selectedType, prefillTheme: data.nextSeed } })}
                className="mt-2 text-xs text-ink-600 hover:text-ink-900 underline underline-offset-2"
              >
                この問いから書き始める →
              </button>
            </div>
          )}
        </div>

        {/* Stats row */}
        {totalSessions > 0 && (
          <div className="grid grid-cols-2 gap-3 fade-in">
            <div className="card text-center py-4">
              <div className="text-3xl font-serif text-ink-900">{totalSessions}</div>
              <div className="text-xs text-ink-400 mt-1">書いた本数</div>
            </div>
            <div className="card text-center py-4">
              <div className="text-3xl font-serif text-ink-900">
                {new Set(data.sessions.map(s => s.type)).size}
              </div>
              <div className="text-xs text-ink-400 mt-1">使った型の種類</div>
            </div>
          </div>
        )}

        {/* Type selection */}
        <div className="card fade-in">
          <p className="step-header mb-3">使う型を選ぶ</p>
          <div className="space-y-2 mb-4">
            {WRITING_TYPES.map(type => {
              const locked = type.isPremium && data.plan === 'free'
              const isSelected = selectedType === type.id && !locked
              return (
                <button
                  key={type.id}
                  onClick={() => handleTypeClick(type)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-ink-800 bg-ink-900 text-white'
                      : locked
                      ? 'border-ink-100 bg-ink-50 text-ink-400'
                      : 'border-ink-200 hover:border-ink-400 text-ink-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{type.emoji}</span>
                    <div>
                      <div className="font-medium text-sm">{type.name}</div>
                      <div className={`text-xs mt-0.5 ${isSelected ? 'text-white/70' : 'text-ink-400'}`}>
                        {type.description}
                      </div>
                    </div>
                  </div>
                  {locked && <Lock size={14} className="text-ink-300 shrink-0" />}
                </button>
              )
            })}
          </div>

          <button
            onClick={handleStart}
            className="w-full btn-primary text-center"
          >
            {wroteThisWeek ? 'もう一度書く' : '今週書く'} — {selectedTypeData?.name}
          </button>
        </div>

        {/* Badges */}
        {earnedBadges.length > 0 && (
          <div className="card fade-in">
            <div className="flex items-center gap-2 mb-3">
              <Trophy size={16} className="text-ink-400" />
              <p className="step-header">バッジ</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {earnedBadges.map(b => (
                <div key={b.id} title={b.desc} className="flex items-center gap-1.5 bg-ink-50 border border-ink-100 rounded-full px-3 py-1.5 text-sm">
                  <span>{b.emoji}</span>
                  <span className="text-ink-700">{b.label}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-ink-400 mt-3">
              未獲得: {BADGES.filter(b => !data.badges.includes(b.id)).map(b => b.emoji).join(' ')}
            </p>
          </div>
        )}

        {/* Past sessions */}
        {totalSessions > 0 && (
          <div className="card fade-in">
            <p className="step-header mb-3">過去に書いたもの</p>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {data.sessions.slice(0, 10).map((s, i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-ink-50 last:border-0">
                  <span className="text-lg">{WRITING_TYPES.find(t => t.id === s.type)?.emoji ?? '📝'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-800 truncate">{s.theme}</p>
                    <p className="text-xs text-ink-400">{s.date} · {WRITING_TYPES.find(t => t.id === s.type)?.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Invite */}
        <div className="card fade-in">
          <div className="flex items-start gap-3">
            <UserPlus size={20} className="text-ink-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-ink-800 text-sm mb-1">就活仲間を誘う</p>
              <p className="text-xs text-ink-500 mb-3">
                友達を招待すると、あなたも相手も全部の型が1ヶ月使えます。一緒に連続記録を競おう。
              </p>
              <button
                onClick={() => {
                  navigator.clipboard.writeText('https://thinkwrite.app/invite/demo123')
                  alert('招待リンクをコピーしました！')
                }}
                className="text-sm border border-ink-300 text-ink-700 px-4 py-2 rounded-lg hover:bg-ink-100 transition-colors"
              >
                招待リンクをコピー
              </button>
            </div>
          </div>
        </div>

      </main>

      {showPaywall && (
        <PaywallModal onClose={() => setShowPaywall(false)} onUpgrade={handleUpgrade} />
      )}
      {showShare && (
        <ShareModal
          streak={streak}
          totalSessions={totalSessions}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  )
}
