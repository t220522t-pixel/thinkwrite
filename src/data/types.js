export const WRITING_TYPES = [
  {
    id: 'prep',
    name: 'PREP型',
    emoji: '📝',
    description: '結論→理由→具体例→結論。就活・論文の基本形。',
    isPremium: false,
    fields: [
      { id: 'point1',   label: '結論（Point）',      hint: 'あなたが一番伝えたいことは何？ 一文で。' },
      { id: 'reason',   label: '理由（Reason）',      hint: 'なぜそう言える？ その根拠は？' },
      { id: 'example',  label: '具体例（Example）',   hint: '実際にあった出来事や数字で言うと？' },
      { id: 'point2',   label: '結論（Point）',       hint: 'もう一度、結論を自分の言葉で言うと？' },
    ],
  },
  {
    id: '5w1h',
    name: '5W1H型',
    emoji: '🔍',
    description: '誰が・何を・いつ・どこで・なぜ・どうやって。調べ物の整理に最適。',
    isPremium: true,
    fields: [
      { id: 'who',   label: '誰が（Who）',        hint: '誰が関わった？ 誰の話？' },
      { id: 'what',  label: '何を（What）',        hint: '何が起きた？ 何がテーマ？' },
      { id: 'when',  label: 'いつ（When）',        hint: 'いつの話？ 時代や時期は？' },
      { id: 'where', label: 'どこで（Where）',     hint: 'どこで起きた？ どの範囲の話？' },
      { id: 'why',   label: 'なぜ（Why）',         hint: 'なぜ？ あなたの推測も書いていい。' },
      { id: 'how',   label: 'どうやって（How）',   hint: 'どんな方法や仕組みで？' },
    ],
  },
  {
    id: 'compare',
    name: '比較型',
    emoji: '⚖️',
    description: '2つを比べて自分の立場を決める。批判的思考を鍛える。',
    isPremium: true,
    fields: [
      { id: 'a',    label: 'Aとは',          hint: '最初のもの（人・考え・選択肢）を説明しよう。' },
      { id: 'b',    label: 'Bとは',          hint: 'もう一方を説明しよう。' },
      { id: 'diff', label: '2つの違い',      hint: 'どの観点で比べる？ 値段・質・時間・効果…' },
      { id: 'mine', label: '自分の立場',     hint: 'で、あなたはどっちを選ぶ？ なぜ？' },
    ],
  },
  {
    id: 'summary',
    name: '要約＋意見型',
    emoji: '💡',
    description: '事実と意見を分ける。情報の信頼性思想と直結する型。',
    isPremium: true,
    fields: [
      { id: 'summary', label: '要約（自分の言葉で）', hint: 'この情報を、自分の言葉で3行にすると？ AIに任せず自分で書く。' },
      { id: 'opinion', label: '自分の意見',          hint: 'それに対して、あなたはどう思う？ 賛成・反対・なぜ？' },
    ],
  },
  {
    id: 'question',
    name: '問い立て型',
    emoji: '❓',
    description: '問いを生む力を鍛える。これが書ければ卒業に近い。',
    isPremium: true,
    fields: [
      { id: 'q',       label: 'あなたの問い',       hint: '今、一番知りたい・引っかかっている問いは？' },
      { id: 'facts',   label: '調べて分かったこと',  hint: 'その問いについて、分かったことは？' },
      { id: 'remain',  label: '残った疑問',          hint: '調べてみて、新しく出てきた疑問は？（次回のタネになる）' },
    ],
  },
]

export const BADGES = [
  { id: 'first',    emoji: '🌱', label: '最初の一歩',          desc: '初めてセッションを完了した' },
  { id: 'streak3',  emoji: '🔥', label: '3週連続',              desc: '3週連続でセッションを完了した' },
  { id: 'streak8',  emoji: '💎', label: '2ヶ月の継続',          desc: '8週連続を達成した' },
  { id: 'no_hint',  emoji: '🦋', label: '自分の翼で飛ぶ',      desc: '問いかけなしでセッションを完了した（卒業に近い！）' },
  { id: 'all_types',emoji: '🌟', label: 'すべての型を制覇',    desc: '5つの型すべてでセッションを完了した' },
]

export const SOCRATIC_QUESTIONS = [
  'なぜそう考えた？ もう少し掘り下げてみよう。',
  '反対の立場の人は何と言うだろう？',
  'その具体例は、本当に結論を支えている？',
  '自分の経験や知識と、どうつながる？',
  '一番大事な一文を選ぶとしたら、どれ？',
  '誰かに3分で説明するとしたら、何を外せる？',
]

export const RELIABILITY_QUESTIONS = {
  ai: [
    { id: 'author',   q: '誰が書いた情報？ 専門家・メディア・個人ブログ？' },
    { id: 'date',     q: 'いつの情報？ 古くなっていない？' },
    { id: 'source2',  q: '他の情報源でも同じことを言っている？' },
    { id: 'bias',     q: '書き手に利害関係はない？（会社・政治・商業目的など）' },
    { id: 'primary',  q: 'これは一次情報（元データ）？ それとも誰かの解釈（二次情報）？' },
  ],
  self: [
    { id: 'fact',     q: 'これは事実として確認できる？ それとも自分の感想・意見？' },
    { id: 'memory',   q: '記憶違いの可能性はない？' },
    { id: 'bias',     q: '自分の思い込みが入っていない？' },
  ],
}

export const THEME_SEEDS = [
  '最近気になったニュースや出来事は？',
  '志望業界・志望校でふと疑問に思ったことは？',
  '最近読んだ本・記事・動画で印象に残った内容は？',
  '自分の強みや経験で、まだ言語化できていないものは？',
  '「なぜ？」と思ったことで、まだ調べていないことは？',
]

export const AI_MOCK_RESULTS = (theme) => [
  {
    id: '1',
    type: 'fact',
    label: '事実',
    content: `「${theme}」に関連する主要な背景として、近年この分野では急速な変化が起きています。特に2020年代以降、デジタル化とグローバル化の影響を強く受けています。`,
    source: '経済産業省 白書 2024',
    sourceUrl: 'https://www.meti.go.jp',
    trusted: null,
  },
  {
    id: '2',
    type: 'opinion',
    label: '意見・解釈',
    content: `専門家の間では「${theme}」は今後10年で大きく変容するという見方が強い。ただしそのスピードと方向性については見解が分かれている。`,
    source: 'Harvard Business Review 日本版 2024',
    sourceUrl: 'https://www.dhbr.net',
    trusted: null,
  },
  {
    id: '3',
    type: 'fact',
    label: '事実',
    content: `国内では約7割の学生がこのテーマについて「関心はあるが詳しくない」と回答（サンプル調査）。就活・進路選択においても重要なキーワードとなっている。`,
    source: 'リクルートワークス研究所 2023',
    sourceUrl: 'https://www.works-i.com',
    trusted: null,
  },
]
