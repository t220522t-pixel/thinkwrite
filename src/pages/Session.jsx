import { useState, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Info, ThumbsUp, ThumbsDown, Sparkles, RotateCcw } from 'lucide-react'
import { WRITING_TYPES, RELIABILITY_QUESTIONS, AI_MOCK_RESULTS, SOCRATIC_QUESTIONS, BADGES } from '../data/types.js'
import { useStore } from '../store/useStore.js'
import ShareModal from '../components/ShareModal.jsx'

const STEPS = ['theme', 'gather', 'check', 'write', 'socratic', 'done']

export default function Session() {
  const navigate = useNavigate()
  const location = useLocation()
  const { addSession, data } = useStore()

  const typeId = location.state?.typeId ?? 'prep'
  const prefillTheme = location.state?.prefillTheme ?? ''
  const type = WRITING_TYPES.find(t => t.id === typeId)

  const [step, setStep] = useState(0)
  const [theme, setTheme] = useState(prefillTheme)
  const [infoSource, setInfoSource] = useState(null) // 'self' | 'ai' | 'both'
  const [selfNotes, setSelfNotes] = useState('')
  const [aiResults, setAiResults] = useState([])
  const [aiLoaded, setAiLoaded] = useState(false)
  const [reliabilityAnswers, setReliabilityAnswers] = useState({})  // id -> 'yes'|'no'
  const [usedItems, setUsedItems] = useState({})  // id -> boolean
  const [writing, setWriting] = useState({})  // fieldId -> string
  const [socraticOn, setSocraticOn] = useState(true)
  const [socraticIdx, setSocraticIdx] = useState(0)
  const [socraticAnswer, setSocraticAnswer] = useState('')
  const [earnedBadges, setEarnedBadges] = useState([])
  const [showShare, setShowShare] = useState(false)
  const [seed, setSeed] = useState('')

  const topRef = useRef(null)

  function scrollTop() {
    setTimeout(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  function goNext() {
    let next = step + 1
    // skip socratic if turned off or already went
    if (STEPS[next] === 'socratic' && !socraticOn) next++
    setStep(next)
    scrollTop()
  }

  function goBack() {
    let prev = step - 1
    if (STEPS[prev] === 'socratic' && !socraticOn) prev--
    setStep(Math.max(0, prev))
    scrollTop()
  }

  function loadAI() {
    setAiLoaded(false)
    setTimeout(() => {
      setAiResults(AI_MOCK_RESULTS(theme))
      setAiLoaded(true)
    }, 1200)
  }

  function handleSourceSelect(src) {
    setInfoSource(src)
    if (src === 'ai' || src === 'both') loadAI()
  }

  function toggleReliability(id, val) {
    setReliabilityAnswers(prev => ({ ...prev, [id]: prev[id] === val ? undefined : val }))
  }

  function toggleUsed(id) {
    setUsedItems(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const checkedItems = aiResults.filter(r =>
    (reliabilityAnswers[`${r.id}_author`] || reliabilityAnswers[`${r.id}_date`]) && usedItems[r.id]
  )

  const allReliabilityDone = aiResults.length === 0 || aiResults.every(r =>
    RELIABILITY_QUESTIONS.ai.every(q => reliabilityAnswers[`${r.id}_${q.id}`] !== undefined)
  )

  const selfReliabilityDone = !selfNotes.trim() || RELIABILITY_QUESTIONS.self.every(q =>
    reliabilityAnswers[`self_${q.id}`] !== undefined
  )

  const canProceedCheck = allReliabilityDone && selfReliabilityDone

  const writingComplete = type?.fields.every(f => (writing[f.id] || '').trim().length > 0)

  function handleFinish() {
    const session = {
      type: typeId,
      theme,
      writing,
      date: new Date().toLocaleDateString('ja-JP'),
      skippedSocratic: !socraticOn,
      seed: seed || undefined,
    }
    const badges = addSession(session)
    setEarnedBadges(badges)
    setStep(STEPS.indexOf('done'))
    scrollTop()
  }

  const stepLabel = ['テーマ', '情報収集', '信頼性チェック', '書く', '問いかけ', '完成']
  const currentLabel = stepLabel[step] ?? '完成'
  const progress = Math.round((step / (STEPS.length - 1)) * 100)

  return (
    <div className="min-h-screen bg-ink-50" ref={topRef}>
      {/* Header */}
      <header className="border-b border-ink-100 bg-white px-4 py-4 sticky top-0 z-10">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => navigate('/')} className="text-ink-400 hover:text-ink-700 flex items-center gap-1 text-sm">
              <ArrowLeft size={16} /> ホーム
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs text-ink-400">{type?.emoji} {type?.name}</span>
              {step < STEPS.indexOf('done') && (
                <span className="text-xs text-ink-400">{currentLabel}</span>
              )}
            </div>
          </div>
          {/* Progress bar */}
          <div className="h-1 bg-ink-100 rounded-full">
            <div
              className="h-1 bg-ink-800 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">

        {/* STEP 0: Theme */}
        {step === 0 && (
          <div className="space-y-4 fade-in">
            <div>
              <p className="step-header">ステップ1 / 5</p>
              <h2 className="text-2xl font-serif text-ink-900 mb-1">テーマを決める</h2>
              <p className="text-sm text-ink-500">自分の興味・書きたいことを入力してください。</p>
            </div>

            <textarea
              className="input-field h-28"
              placeholder="例：なぜ日本の就活は独特な形になったのか"
              value={theme}
              onChange={e => setTheme(e.target.value)}
            />

            <div className="card">
              <p className="text-xs text-ink-400 mb-2 flex items-center gap-1"><Info size={12} /> 思い浮かばなければ…</p>
              <div className="space-y-1.5">
                {[
                  '最近気になったニュースや出来事',
                  '志望業界・志望校で疑問に思ったこと',
                  '読んだ本・動画で印象に残った内容',
                  '自分の強みで、まだ言語化できていないもの',
                ].map(s => (
                  <button
                    key={s}
                    onClick={() => setTheme(s)}
                    className="block w-full text-left text-sm text-ink-600 hover:text-ink-900 hover:bg-ink-50 rounded px-2 py-1 transition-colors"
                  >
                    → {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              className="btn-primary w-full"
              disabled={!theme.trim()}
              onClick={goNext}
            >
              次へ — 情報を集める <ArrowRight size={16} className="inline" />
            </button>
          </div>
        )}

        {/* STEP 1: Gather */}
        {step === 1 && (
          <div className="space-y-4 fade-in">
            <div>
              <p className="step-header">ステップ2 / 5</p>
              <h2 className="text-2xl font-serif text-ink-900 mb-1">情報を集める</h2>
              <p className="text-sm text-ink-700 bg-ink-100 rounded-lg px-3 py-2 mb-2">テーマ：{theme}</p>
              <p className="text-sm text-ink-500">自分の知識から書き出すか、AIに調べてもらうか、または両方を選べます。</p>
            </div>

            {!infoSource && (
              <div className="space-y-2">
                {[
                  { key: 'self', label: '自分の知識・経験から書き出す', desc: '頭の中にあることを整理する。自己分析やガクチカに最適。', emoji: '🧠' },
                  { key: 'ai',   label: 'AIに調べてもらう',              desc: 'AIが出典つきで情報を提示。あなたが信頼性を判断する。', emoji: '🔎' },
                  { key: 'both', label: '両方使う',                       desc: '自分の知識＋AIの情報を合わせて使う。', emoji: '⚡' },
                ].map(opt => (
                  <button
                    key={opt.key}
                    onClick={() => handleSourceSelect(opt.key)}
                    className="w-full text-left border border-ink-200 rounded-xl p-4 hover:border-ink-500 hover:bg-ink-50 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{opt.emoji}</span>
                      <div>
                        <div className="font-medium text-ink-800">{opt.label}</div>
                        <div className="text-xs text-ink-400 mt-0.5">{opt.desc}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {infoSource && (
              <div className="space-y-4">
                {/* Self notes */}
                {(infoSource === 'self' || infoSource === 'both') && (
                  <div className="card">
                    <p className="font-medium text-ink-800 mb-2 flex items-center gap-2">🧠 自分の知識・経験</p>
                    <textarea
                      className="input-field h-32"
                      placeholder="このテーマについて、自分が知っていること・感じていること・経験したことを自由に書き出してください。箇条書きでOK。"
                      value={selfNotes}
                      onChange={e => setSelfNotes(e.target.value)}
                    />
                  </div>
                )}

                {/* AI results */}
                {(infoSource === 'ai' || infoSource === 'both') && (
                  <div className="card">
                    <p className="font-medium text-ink-800 mb-2 flex items-center gap-2">🔎 AIが集めた情報</p>
                    {!aiLoaded ? (
                      <div className="flex items-center gap-2 text-ink-400 py-4">
                        <div className="w-4 h-4 border-2 border-ink-300 border-t-ink-700 rounded-full animate-spin" />
                        調べています…
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {aiResults.map(r => (
                          <div key={r.id} className="border border-ink-100 rounded-lg p-3">
                            <div className="flex items-start justify-between mb-1">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                r.type === 'fact' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                              }`}>{r.label}</span>
                            </div>
                            <p className="text-sm text-ink-800 mb-2">{r.content}</p>
                            <p className="text-xs text-ink-400">出典：{r.source}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-2">
                  <button onClick={() => { setInfoSource(null); setAiLoaded(false) }} className="btn-secondary text-sm py-2">
                    <RotateCcw size={14} className="inline mr-1" />選び直す
                  </button>
                  <button
                    className="btn-primary flex-1"
                    onClick={goNext}
                    disabled={
                      (infoSource === 'self' && !selfNotes.trim()) ||
                      (infoSource === 'ai' && !aiLoaded) ||
                      (infoSource === 'both' && (!selfNotes.trim() || !aiLoaded))
                    }
                  >
                    次へ — 信頼性チェック <ArrowRight size={16} className="inline" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Reliability Check */}
        {step === 2 && (
          <div className="space-y-4 fade-in">
            <div>
              <p className="step-header">ステップ3 / 5 — 必須</p>
              <h2 className="text-2xl font-serif text-ink-900 mb-1">信頼性チェック</h2>
              <p className="text-sm text-ink-500">「この情報は信じていいか」を自分で判断します。AIは判定しません。</p>
            </div>

            {/* Self knowledge check */}
            {(infoSource === 'self' || infoSource === 'both') && selfNotes.trim() && (
              <div className="card">
                <p className="font-medium text-ink-800 mb-3">🧠 自分の知識のチェック</p>
                {RELIABILITY_QUESTIONS.self.map(q => (
                  <div key={q.id} className="mb-4">
                    <p className="text-sm text-ink-700 mb-2">{q.q}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleReliability(`self_${q.id}`, 'yes')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                          reliabilityAnswers[`self_${q.id}`] === 'yes'
                            ? 'bg-green-50 border-green-400 text-green-700'
                            : 'border-ink-200 text-ink-500 hover:border-ink-400'
                        }`}
                      >
                        <ThumbsUp size={13} /> はい
                      </button>
                      <button
                        onClick={() => toggleReliability(`self_${q.id}`, 'no')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                          reliabilityAnswers[`self_${q.id}`] === 'no'
                            ? 'bg-red-50 border-red-300 text-red-600'
                            : 'border-ink-200 text-ink-500 hover:border-ink-400'
                        }`}
                      >
                        <ThumbsDown size={13} /> 要確認
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* AI info check */}
            {(infoSource === 'ai' || infoSource === 'both') && aiResults.map(r => (
              <div key={r.id} className="card">
                <div className="mb-3 p-3 bg-ink-50 rounded-lg">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    r.type === 'fact' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                  }`}>{r.label}</span>
                  <p className="text-sm text-ink-700 mt-1">{r.content}</p>
                  <p className="text-xs text-ink-400 mt-1">出典：{r.source}</p>
                </div>

                {RELIABILITY_QUESTIONS.ai.map(q => (
                  <div key={q.id} className="mb-3">
                    <p className="text-sm text-ink-700 mb-2">{q.q}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleReliability(`${r.id}_${q.id}`, 'yes')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                          reliabilityAnswers[`${r.id}_${q.id}`] === 'yes'
                            ? 'bg-green-50 border-green-400 text-green-700'
                            : 'border-ink-200 text-ink-500 hover:border-ink-400'
                        }`}
                      >
                        <ThumbsUp size={13} /> はい
                      </button>
                      <button
                        onClick={() => toggleReliability(`${r.id}_${q.id}`, 'no')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                          reliabilityAnswers[`${r.id}_${q.id}`] === 'no'
                            ? 'bg-red-50 border-red-300 text-red-600'
                            : 'border-ink-200 text-ink-500 hover:border-ink-400'
                        }`}
                      >
                        <ThumbsDown size={13} /> 要確認
                      </button>
                    </div>
                  </div>
                ))}

                <div className="mt-3 pt-3 border-t border-ink-100 flex items-center gap-2">
                  <button
                    onClick={() => toggleUsed(r.id)}
                    className={`flex items-center gap-2 text-sm transition-colors ${
                      usedItems[r.id] ? 'text-ink-800' : 'text-ink-400'
                    }`}
                  >
                    {usedItems[r.id] ? <CheckCircle2 size={16} className="text-green-600" /> : <Circle size={16} />}
                    この情報を使う
                  </button>
                </div>
              </div>
            ))}

            {!canProceedCheck && (
              <p className="text-xs text-ink-400 text-center">すべての項目に回答してから次に進めます</p>
            )}

            <div className="flex gap-2">
              <button onClick={goBack} className="btn-secondary text-sm py-2 px-4">
                <ArrowLeft size={14} className="inline" /> 戻る
              </button>
              <button
                className="btn-primary flex-1"
                onClick={goNext}
                disabled={!canProceedCheck}
              >
                次へ — 書く <ArrowRight size={16} className="inline" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Write */}
        {step === 3 && (
          <div className="space-y-4 fade-in">
            <div>
              <p className="step-header">ステップ4 / 5</p>
              <h2 className="text-2xl font-serif text-ink-900 mb-1">{type?.name}で書く</h2>
              <p className="text-sm text-ink-500">文章を組み立てるのはあなた。AIは書きません。</p>
            </div>

            <div className="text-sm text-ink-700 bg-ink-100 rounded-lg px-3 py-2">テーマ：{theme}</div>

            {/* Used info reference */}
            {Object.values(usedItems).some(Boolean) && (
              <div className="card bg-blue-50 border-blue-100">
                <p className="text-xs text-blue-700 font-medium mb-2">✓ 信頼性チェック済みの情報（参考にできます）</p>
                {aiResults.filter(r => usedItems[r.id]).map(r => (
                  <p key={r.id} className="text-xs text-blue-800 mb-1">・{r.content.slice(0, 80)}…</p>
                ))}
              </div>
            )}

            {type?.fields.map(field => (
              <div key={field.id} className="card">
                <label className="font-medium text-ink-800 block mb-1">{field.label}</label>
                <p className="text-xs text-ink-400 mb-2 flex items-center gap-1">
                  <Info size={11} /> {field.hint}
                </p>
                <textarea
                  className="input-field h-24"
                  value={writing[field.id] ?? ''}
                  onChange={e => setWriting(prev => ({ ...prev, [field.id]: e.target.value }))}
                  placeholder="ここに書いてください…"
                />
              </div>
            ))}

            <div className="flex gap-2">
              <button onClick={goBack} className="btn-secondary text-sm py-2 px-4">
                <ArrowLeft size={14} className="inline" /> 戻る
              </button>
              <button
                className="btn-primary flex-1"
                onClick={() => {
                  if (socraticOn) goNext()
                  else handleFinish()
                }}
                disabled={!writingComplete}
              >
                {socraticOn ? '次へ — 問いかけ' : '完成させる'} <ArrowRight size={16} className="inline" />
              </button>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setSocraticOn(v => !v)}
                className={`text-xs flex items-center gap-1.5 transition-colors ${
                  socraticOn ? 'text-ink-600' : 'text-ink-300'
                }`}
              >
                <Sparkles size={12} />
                {socraticOn ? 'ソクラテス式の問いかけ：オン' : '問いかけ：オフ（スキップ）'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Socratic */}
        {step === 4 && (
          <div className="space-y-4 fade-in">
            <div>
              <p className="step-header">ステップ5 / 5</p>
              <h2 className="text-2xl font-serif text-ink-900 mb-1">問いかけ</h2>
              <p className="text-sm text-ink-500">書いた内容を深めます。不要なら飛ばせます。</p>
            </div>

            <div className="card bg-amber-50 border-amber-100">
              <p className="text-sm text-amber-800 font-medium mb-3">
                {SOCRATIC_QUESTIONS[socraticIdx % SOCRATIC_QUESTIONS.length]}
              </p>
              <textarea
                className="input-field h-24 bg-white"
                value={socraticAnswer}
                onChange={e => setSocraticAnswer(e.target.value)}
                placeholder="思ったことを自由に書いてください…"
              />
              {socraticIdx < SOCRATIC_QUESTIONS.length - 1 && (
                <button
                  onClick={() => { setSocraticIdx(i => i + 1); setSocraticAnswer('') }}
                  className="mt-2 text-xs text-amber-700 underline underline-offset-2"
                >
                  別の問いに変える →
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <button onClick={goBack} className="btn-secondary text-sm py-2 px-4">
                <ArrowLeft size={14} className="inline" /> 戻る
              </button>
              <button className="btn-primary flex-1" onClick={handleFinish}>
                完成させる ✓
              </button>
            </div>

            <button onClick={handleFinish} className="w-full text-xs text-ink-400 hover:text-ink-600 text-center">
              問いかけをスキップして完成させる
            </button>
          </div>
        )}

        {/* STEP 5: Done */}
        {step === STEPS.indexOf('done') && (
          <div className="space-y-5 fade-in">
            <div className="text-center py-4">
              <div className="text-6xl mb-3">🎉</div>
              <h2 className="text-2xl font-serif text-ink-900 mb-1">完成！</h2>
              <p className="text-ink-500 text-sm">{data.streak}週連続 · 合計{data.sessions.length}本</p>
            </div>

            {/* New badges */}
            {earnedBadges.length > 0 && (
              <div className="card border-amber-200 bg-amber-50 text-center">
                <p className="text-sm font-medium text-amber-800 mb-2">新しいバッジを獲得！</p>
                <div className="flex justify-center gap-3">
                  {earnedBadges.map(id => {
                    const b = BADGES.find(b => b.id === id)
                    return b ? (
                      <div key={id} className="text-center">
                        <div className="text-3xl pop">{b.emoji}</div>
                        <div className="text-xs text-amber-700 mt-1">{b.label}</div>
                      </div>
                    ) : null
                  })}
                </div>
              </div>
            )}

            {/* Written content summary */}
            <div className="card">
              <p className="step-header mb-2">今回書いた内容</p>
              <p className="text-sm font-medium text-ink-800 mb-3">テーマ：{theme}</p>
              {type?.fields.map(f => (
                <div key={f.id} className="mb-3">
                  <p className="text-xs text-ink-400 mb-1">{f.label}</p>
                  <p className="text-sm text-ink-800 whitespace-pre-wrap">{writing[f.id]}</p>
                </div>
              ))}
            </div>

            {/* Next seed */}
            <div className="card">
              <p className="step-header mb-2">次回のタネ（残った疑問）</p>
              <textarea
                className="input-field h-20"
                placeholder="今回書いて、新しく出てきた疑問や気になったことを残しておこう。次回の書き出しに使えます。"
                value={seed}
                onChange={e => setSeed(e.target.value)}
              />
              {seed.trim() && (
                <p className="text-xs text-ink-400 mt-1">※ ホームに「前回残した問い」として表示されます</p>
              )}
            </div>

            {/* Share */}
            <button
              onClick={() => setShowShare(true)}
              className="w-full border border-ink-300 text-ink-700 py-3 rounded-xl hover:bg-ink-100 transition-colors flex items-center justify-center gap-2"
            >
              <span>今週の頑張りをシェアする</span>
            </button>

            <button
              onClick={() => navigate('/')}
              className="btn-primary w-full"
            >
              ホームに戻る
            </button>
          </div>
        )}

      </main>

      {showShare && (
        <ShareModal
          streak={data.streak}
          totalSessions={data.sessions.length}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  )
}
