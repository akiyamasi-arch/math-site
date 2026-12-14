// シミュレーションアプリの一覧データ。
// added（追加日）を入れておくと、トップページの「更新情報」に自動で載ります。
//
// order（表示順）… 単元ごとに「授業で扱う順番」で並べるための番号。
//   小さい数字ほど先に表示されます（10, 20, 30 …のように間隔をあけておくと、
//   後から間に差し込みやすくなります）。order が無いものは最後に回ります。
const APP_DATA = [
  {
    subject: "数学Ⅰ",
    unit: "2次関数",
    order: 5,
    title: "代入・関数の値 ステップ道場",
    description: "2x を 2×x に戻す、マイナスの数はカッコをつけて代入する、から始めて、y = x²−3x+2 のような式の値を求めるまでを5つのステージで練習します。まちがえた問題は最後にもう一度出ます。つまずきレポートに名前を入れてコピーし、提出できます。",
    file: "apps/function-value-dojo.html",
    thumb: "apps/thumbs/function-value-dojo.jpg",
    added: "2026-12-07"
  },
  {
    subject: "数学Ⅰ",
    unit: "2次関数",
    order: 8,
    title: "2次関数グラフ作成ツール",
    description: "式を入れるとグラフがかけます。一般形・平方完成の形のどちらでも入力でき、定義域をつけたり、係数を文字（k など）にして動かしたりできます。頂点・軸、x 軸との共有点、最大値・最小値も確かめられます。",
    file: "apps/quadratic-grapher.html",
    added: "2026-12-08",
    thumb: "apps/thumbs/quadratic-grapher.jpg"
  },
  {
    subject: "数学Ⅰ",
    unit: "2次関数",
    order: 10,
    title: "2次関数のグラフ演習（頂点を答える）",
    description: "グラフまたは式から頂点の座標を答える5問の演習。得点と時間が記録され、提出用テキストをコピーできます。",
    file: "apps/vertex-quiz.html",
    thumb: "apps/thumbs/vertex-quiz.jpg",
    added: "2026-09-09"
  },
  {
    subject: "数学Ⅰ",
    unit: "2次関数",
    order: 20,
    title: "最大・最小の基本（スライド＋確認テスト）",
    description: "平方完成から最大値・最小値を求める考え方をスライドで学び、最後に5問の確認テストで確かめます。",
    file: "apps/max-min-basics.html",
    thumb: "apps/thumbs/max-min-basics.jpg",
    added: "2026-09-09"
  },
  {
    subject: "数学Ⅰ",
    unit: "2次関数",
    order: 30,
    title: "トマト収穫量シミュレーター",
    description: "肥料の量と収穫量の関係（y = -2(x-4)² + 32）を動かしながら、最大値の求め方を学びます。定義域に制限がある場合も体験できます。",
    file: "apps/tomato-max-min.html",
    thumb: "apps/thumbs/tomato-max-min.jpg",
    added: "2026-09-09"
  },
  {
    subject: "数学Ⅰ",
    unit: "2次関数",
    order: 40,
    title: "2次不等式ビジュアライザー",
    description: "係数と不等号を入れると、グラフのどの部分が答えになるかを段階的に確認できます。",
    file: "apps/quadratic-inequality.html",
    thumb: "apps/thumbs/quadratic-inequality.jpg",
    added: "2026-09-08"
  },
  {
    subject: "数学Ⅰ",
    unit: "数と式",
    order: 10,
    title: "面積タイルで見る展開・因数分解",
    description: "x²・x・1 のタイルを並べて長方形をつくり、「縦×横＝タイルの面積の合計」から展開と因数分解のしくみを1段階ずつ確かめます。因数分解では、1 のタイルの並べ方を自分で選んで試します。",
    file: "apps/algebra-tiles.html",
    thumb: "apps/thumbs/algebra-tiles.jpg",
    added: "2026-09-11"
  },
  {
    subject: "数学Ⅰ",
    unit: "数と式",
    order: 20,
    title: "たすき掛けナビ",
    description: "ax²+bx+c の因数分解を、数の組み合わせを自分で選ぶ → 斜めに掛ける → 足して確かめる、の順に進めます。はずれた組み合わせも記録に残り、合うまで何度でも試せます。",
    file: "apps/tasuki-navi.html",
    thumb: "apps/thumbs/tasuki-navi.jpg",
    added: "2026-09-11"
  },
  {
    subject: "数学Ⅰ",
    unit: "数と式",
    order: 30,
    title: "循環小数を分数に直す",
    description: "0.2727… を 100 倍した式と上下に並べ、限りなく続く「しっぽ」がそろって引き算で消えるようすを見ながら、循環小数を分数に直す手順を確かめます。0.999… ＝ 1 のふしぎも体験できます。",
    file: "apps/repeating-decimal.html",
    thumb: "apps/thumbs/repeating-decimal.jpg",
    added: "2026-09-11"
  },
  {
    subject: "数学Ⅰ",
    unit: "数と式",
    order: 40,
    title: "√2 はどれくらい？（数直線で追いつめる）",
    description: "面積 2 m² の正方形の1辺を、予想した数を2乗して確かめながら、数直線を拡大して1けたずつ追いつめます。いつまでも終わらない無理数と、ぴったり終わる数のちがいを体験します。",
    file: "apps/sqrt-zoom.html",
    thumb: "apps/thumbs/sqrt-zoom.jpg",
    added: "2026-09-11"
  },
  {
    subject: "数学Ⅰ",
    unit: "数と式",
    order: 45,
    tag: "発展",
    title: "ε-δ 論法：「限りなく近づく」を勝負で言い切る",
    description: "「√2 はどれくらい？」の続き。興味のある人向け。相手が出す誤差 ε に、あなたが δ で答える勝負を、グラフの「箱」を使って体験します。どこまで拡大しても勝てる x² と、どうやっても勝てない「切れたグラフ」をくらべ、大学で学ぶ ε-δ 論法の意味をつかみます。",
    file: "apps/sqrt-epsilon-delta.html",
    thumb: "apps/thumbs/sqrt-epsilon-delta.jpg",
    added: "2026-10-13"
  },
  {
    subject: "数学Ⅰ",
    unit: "数と式",
    order: 50,
    title: "正方形で見る (x+y)² と x²+y²",
    description: "1辺 x+y の正方形を4つに切り分けて (x+y)²＝x²+2xy+y² を確かめ、そこから x²+y²＝(x+y)²−2xy を導きます。和と積だけで値を求める確認問題付き。",
    file: "apps/square-identity.html",
    thumb: "apps/thumbs/square-identity.jpg",
    added: "2026-09-11"
  },
  {
    subject: "数学Ⅰ",
    unit: "数と式",
    order: 60,
    title: "数直線で解く1次不等式・連立不等式",
    description: "移項 → 両辺を割る、の手順を1段階ずつ進め、答えを数直線に表します。マイナスで割ると不等号の向きが変わるところ、連立不等式で2つの範囲が重なるところを確かめます。苗の本数を考える文章題付き。",
    file: "apps/linear-inequality.html",
    thumb: "apps/thumbs/linear-inequality.jpg",
    added: "2026-09-11"
  },
  {
    subject: "数学Ⅰ",
    unit: "数と式",
    order: 70,
    title: "絶対値は「距離」",
    description: "数直線の上で点を動かしながら、|x−a| が「a からの距離」であることを確かめ、|x−3|<2 のような絶対値を含む方程式・不等式の答えを図から読み取ります。確認問題付き。",
    file: "apps/absolute-distance.html",
    thumb: "apps/thumbs/absolute-distance.jpg",
    added: "2026-09-11"
  },
  {
    subject: "数学Ⅰ",
    unit: "図形と計量",
    order: 10,
    title: "三角比みつけ（向きが変わっても迷わない）",
    description: "直角三角形を回したり裏返したりしながら、θ から見た対辺・隣辺・斜辺を1つずつ確かめ、「斜辺分の対辺」の形で三角比を組み立てます。図の辺をタップして答える練習8問付き。",
    file: "apps/trig-find-ratio.html",
    thumb: "apps/thumbs/trig-find-ratio.jpg",
    added: "2026-09-10"
  },
  {
    subject: "数学Ⅰ",
    unit: "図形と計量",
    order: 20,
    title: "30°・45°・60°の三角比（つくる→瞬間に答える）",
    description: "正三角形と正方形を切って 1:√3:2、1:1:√2 の三角形を自分でつくり、sin 60° などの値がどこから来るのかを確かめます。そのあと、瞬間に答えるフラッシュ練習ができます。",
    file: "apps/trig-special-values.html",
    thumb: "apps/thumbs/trig-special-values.jpg",
    added: "2026-09-10"
  },
  {
    subject: "数学Ⅰ",
    unit: "図形と計量",
    order: 30,
    title: "三角比の相互関係シミュレーター",
    description: "角θを動かしながら、単位円の図の上で sin²θ+cos²θ=1 をはじめとする3つの相互関係が成り立つ理由を1段階ずつ確かめます。確認クイズ付き。",
    file: "apps/trig-identities.html",
    thumb: "apps/thumbs/trig-identities.jpg",
    added: "2026-09-10"
  },
  {
    subject: "数学Ⅰ",
    unit: "図形と計量",
    order: 40,
    title: "三角比で高さ・距離を求める（立式トレーニング）",
    description: "木の高さ・はしご・ハウスの屋根・傾斜畑の4場面で、絵の中から直角三角形を取り出し、どの比（sin・cos・tan）を使うかを自分で選んで式を立てるところまでを段階的に練習します。",
    file: "apps/trig-application.html",
    thumb: "apps/thumbs/trig-application.jpg",
    added: "2026-09-10"
  },
  {
    subject: "数学Ⅰ",
    unit: "図形と計量",
    order: 50,
    title: "三角比の拡張（鋭角から0°〜180°へ）",
    description: "120° の直角三角形はつくれない。では sin 120° は？ 直角三角形を座標平面に置き、辺の比を「点の座標」で言いかえるところから、0°〜180° の三角比の定義までを1段階ずつ組み立てます。点を動かして符号や 0°・90°・180° の値も確かめられます。確認クイズ付き。",
    file: "apps/trig-extension.html",
    thumb: "apps/thumbs/trig-extension.jpg",
    added: "2026-09-28"
  },
  {
    subject: "数学A",
    unit: "図形の性質",
    order: 10,
    title: "どこに集合する？",
    description: "Aさん・Bさん・Cさんの3人が待ち合わせをします。3人にとって公平な集合場所はどこでしょう。地図をタップすると、そこから3人の家までの距離が出ます。何度でも場所を動かしてさがしてください。町を変えたり、家そのものを動かしたりもできます。",
    file: "apps/meeting-point-search.html",
    thumb: "apps/thumbs/meeting-point-search.jpg",
    added: "2026-09-15"
  },
  {
    subject: "数学A",
    unit: "図形の性質",
    order: 20,
    title: "公平な待ち合わせ場所の見つけ方",
    description: "自分で集合場所をさがしたあとに使います。「2軒から同じ距離」と思う点を打っていくところから始めて、公平な場所が決まるしくみを1段階ずつ確かめます。",
    file: "apps/equidistant-point.html",
    thumb: "apps/thumbs/equidistant-point.jpg",
    added: "2026-09-15"
  },
  {
    subject: "数学A",
    unit: "図形の性質",
    order: 25,
    title: "外接円・内接円の作図",
    description: "コンパスと定規で外心・内心を見つけ、外接円・内接円をかく手順を1段階ずつ進めます。頂点を動かすと作図もいっしょに動くので、鋭角・直角・鈍角三角形で外心の位置がどう変わるかも確かめられます。おまけの「農場クエスト」では、梨の木への水やりや円形の花壇づくりのなやみを、正しい考え方を選びながら部屋を進んで解決します。",
    file: "apps/circumcircle-construction.html",
    thumb: "apps/thumbs/circumcircle-construction.jpg",
    added: "2026-12-02"
  },
  {
    subject: "数学A",
    unit: "図形の性質",
    order: 27,
    title: "円の接線の作図",
    description: "サイロ P から円形の牧草地にぎりぎり接するフェンスを引くには？ 「接線⊥半径」と「半円の弧に対する円周角は90°」から作図の考え方を確かめたあと、定規・コンパス・交点の印を自分で使って作図します。ガイドつきで練習し、最後は手順を見ずに作図できるか挑戦します。",
    file: "apps/tangent-construction.html",
    thumb: "apps/thumbs/tangent-construction.jpg",
    added: "2026-12-08"
  },
  {
    subject: "数学A",
    unit: "図形の性質",
    order: 30,
    title: "図形の性質マスター",
    description: "角の二等分線・外心・内心・重心・円周角・内接四角形・接線・方べきの定理・2つの円。10個の性質を1つずつ、図を見ながら5〜6題ずつ解いて身につけます。問題の数値は開くたびに変わります。1つの性質を全部 ★ にするとマスターカードが1枚もらえ、10枚集めると「図形の性質マスター」の賞状が出ます。",
    file: "apps/zukei-master.html",
    thumb: "apps/thumbs/zukei-master.jpg",
    added: "2026-11-11"
  },
  {
    subject: "数学A",
    unit: "図形の性質",
    order: 40,
    title: "空間の直線・平面（立方体で確かめる）",
    description: "立方体をドラッグして回しながら、2直線（交わる・平行・ねじれ）、直線と平面、2平面の位置関係を確かめます。ねじれの位置の直線を平行移動して「なす角」をつくる様子や、平面を本のように開いて角が変わる様子を自分で動かせます。ことばのクイズつき。",
    file: "apps/space-lines-planes.html",
    thumb: "apps/thumbs/space-lines-planes.jpg",
    added: "2026-12-08"
  },
  {
    subject: "数学A",
    unit: "図形の性質",
    order: 50,
    title: "正多面体の頂点・辺・面（オイラーの多面体定理）",
    description: "5種類の正多面体などを回しながら頂点・辺・面を数えて表をうめると、「頂点−辺＋面」がいつも同じ数になることに気づけます。面をバラバラにしてくっつける「かしこい数え方」を1段階ずつ確かめ、練習問題で身につけます。",
    file: "apps/regular-polyhedra.html",
    thumb: "apps/thumbs/regular-polyhedra.jpg",
    added: "2026-12-14"
  },
  {
    subject: "数学A",
    unit: "図形の性質",
    order: 60,
    title: "立体の切断シミュレーター",
    description: "豆腐を切った切り口の形を予想するクイズから始めて、立方体の辺の上の3点をタップすると、切り口のかき方（同じ面の2点を結ぶ・平行な面には平行な線・延長して交点を作る）を1段階ずつ確かめられます。平面を動かして三角形〜正六角形への変化を見たり、切り取った立体の形と体積を調べたりもできます。",
    file: "apps/cube-section.html",
    thumb: "apps/thumbs/cube-section.jpg",
    added: "2026-12-14"
  },
  {
    subject: "数学A",
    unit: "図形の性質",
    order: 70,
    title: "【探究】切る・ボール・ドーム ― 多面体のふしぎな「12」",
    description: "数学が得意な人向けの探究。立方体の切り口は何角形まで？ → 正二十面体の角を切るとサッカーボールに → 五角形はなぜいつも12枚？ → ドーム型ハウスのパイプと金具の数は？ と、これまでの知識（空間の平面・かしこい数え方・オイラーの多面体定理）をつなげて解き明かします。段階ヒントつき、答えの正誤判定と理由の記述、提出用テキストのコピーができます。",
    file: "apps/polyhedra-inquiry.html",
    thumb: "apps/thumbs/polyhedra-inquiry.jpg",
    added: "2026-12-14"
  },
  {
    subject: "数学A",
    unit: "場合の数と確率",
    order: 20,
    title: "約数の個数はなぜかけ算になる？",
    description: "約数を全部書き出し、1つずつ素因数分解して表に並べかえます。「次へ」を押しながら、56 ＝ 2³×7 の約数が (3＋1)(1＋1) 個になる理由を確かめます。好きな数を入れて試すこともできます。",
    file: "apps/divisor-count.html",
    thumb: "apps/thumbs/divisor-count.jpg",
    added: "2026-12-03"
  },
  {
    subject: "数学A",
    unit: "場合の数と確率",
    order: 30,
    title: "約数の個数と総和（表で確かめる・練習問題）",
    description: "好きな自然数を入れると、素因数分解から約数を全部ならべた表を作ります。マスや行を選ぶとしくみが出ます。約数の個数だけでなく、総和が (1＋2＋2²＋…)(1＋3＋…) の形になる理由も表で確かめられ、練習問題で答え合わせもできます。",
    file: "apps/divisor-count-sum.html",
    thumb: "apps/thumbs/divisor-count-sum.jpg",
    added: "2026-12-03"
  },
  {
    subject: "数学A",
    unit: "場合の数と確率",
    order: 40,
    title: "隣り合う順列・両端にくる順列",
    description: "「隣り合う」はひとまとめにして並べ、「両端にくる」は両端から先に置きます。「自分で並べる」でカードや人を実際に並べて数え（順番をまちがえると教えてくれます）、「解説を見る」で 5!×2! や ₅P₂×5! の意味を1段階ずつ確かめます。人数や枚数を変えて自分で問題を作ることもできます。",
    file: "apps/adjacent-ends-permutation.html",
    thumb: "apps/thumbs/adjacent-ends-permutation.jpg",
    added: "2026-12-07"
  },
  {
    subject: "数学A",
    unit: "場合の数と確率",
    order: 50,
    title: "重複順列と円順列",
    description: "「重複順列」では、位や人のボタンをタップして並びを作り、全部書き出して nʳ になることを確かめます。「円順列」では、円卓を回して一列の並びがいくつダブるかを見て、(n−1)! の意味をつかみます。教科書の例題・問題をそのまま選べ、最後に「どっちの数え方か」を選んでから答える練習問題があります。",
    file: "apps/repeat-circle-permutation.html",
    thumb: "apps/thumbs/repeat-circle-permutation.jpg",
    added: "2026-12-10"
  },
  {
    subject: "数学A",
    unit: "場合の数と確率",
    order: 60,
    title: "順列と組合せ　しくみと練習（作物カードを集めよう）",
    description: "「しくみ」では、樹形図を育てて順列の式を、並べ方カードを束ねて組合せの「r! で割る」理由を確かめます。「練習」では、かける数をタップして式をつくってから答えます。正解を重ねると鳥取や全国の作物カードが手に入り、図鑑が埋まっていきます（記録は端末に保存、ふっかつのじゅもんで続きからもできます）。",
    file: "apps/perm-comb-cards.html",
    thumb: "apps/thumbs/perm-comb-cards.jpg",
    added: "2026-12-11"
  },
  {
    subject: "数学Ⅱ",
    unit: "三角関数",
    order: 20,
    title: "三角関数のグラフ（sin・cos・tan）",
    description: "単位円の上の点を自分で動かし、その値をそのままの高さで右へ運んでグラフをなぞります。sin・cos・tan を1つずつ見ることも、3つ同時に重ねて見ることもでき、周期・値域・tan の切れ目を確かめられます。",
    file: "apps/trig-graphs.html",
    thumb: "apps/thumbs/trig-graphs.jpg",
    added: "2026-09-18"
  },
  {
    subject: "数学B",
    unit: "統計的な推測",
    order: 20,
    title: "推測統計を3Dで見る（母集団と標本平均・中心極限定理）",
    description: "「次へ」を押すと、母集団・標本平均・標本分布の図が1段階ずつ組み立てられます。図はドラッグで回転できます。動画①の内容を自分のペースで確かめたいときに使います。",
    file: "apps/suisoku-3d.html",
    thumb: "apps/thumbs/suisoku-3d.jpg",
    added: "2026-10-21"
  }
];
