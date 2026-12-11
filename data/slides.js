// 授業スライドの一覧データ。単元ページの「授業スライド」欄に表示されます
// （スライドが無い単元では欄ごと表示されません）。
// order・added の使い方はアプリ・プリントと同じです。
//
// 載せ方は2通りあります。
// ・Googleスライド … url に共有リンク（https://docs.google.com/presentation/d/…/edit?usp=sharing）を貼る。
//   共有設定が「リンクを知っている全員（閲覧者）」になっている必要があります。クリックするとページ内で見られます。
// ・PowerPoint（.pptx）… 各ページを画像（01.png, 02.png …）に書き出して slides/ の下のフォルダに置き、
//   images にそのフォルダ、pages にページ数を書く。◀ ▶ でページを送れます。
//   ※.pptx ファイル自体は公開されません。スライドを直したら、画像を書き出し直します。
// ・HTMLのスライド（このサイト用に作ったもの）… apps/ などに置いて file にそのパスを書く。表紙をクリックで開きます。
//   cover に画像（スライド1ページ目を書き出したもの）を書くと、表紙がその画像になります。
//   pdf にまとめPDFのパスを書くと、カードの下に PDF ボタンが出ます（pdfTitle・pdfNote でボタンの文字を変えられます）。
// 同じスライドを別の単元にも出したいときは、subject・unit だけ変えた項目をもう1つ足します。
const SLIDE_DATA = [
  {
    subject: "数学A",
    unit: "場合の数と確率",
    order: 20,
    title: "順列と組合せ　式の成り立ち",
    description: "順列はなぜ 5×4×3 のように1つずつ減るのか、組合せはなぜ r! で割るのかを、樹形図が育つ様子と「並べ方カードを束ねる」操作で確かめます。選んでから並べる見方、nCr＝nCn−r、順列か組合せかの見分け問題まで入っています。",
    file: "apps/perm-comb-slides.html",
    cover: "slides/perm-comb-slides/cover.jpg",
    added: "2026-12-11"
  },
  {
    subject: "数学Ⅰ",
    unit: "2次関数",
    order: 10,
    title: "関数と2次関数のグラフ（No.22〜27）",
    description: "関数の値・1次関数のグラフから、y＝ax² の a のはたらき、グラフの平行移動（頂点と軸）までを、問いに答えながら確かめます。グラフを動かして確かめたり、確認問題で頂点と軸・グラフの形を答えたりできます。",
    file: "apps/function-graphs-22-27.html",
    cover: "slides/function-graphs-22-27/cover.jpg",   // 表紙の画像（スライド1ページ目を書き出したもの）
    pdf: "2次関数/関数と2次関数のグラフ_まとめ_No22-27_A4.pdf",
    pdfTitle: "まとめ（No.22〜27）",
    pdfNote: "A4・1枚。印刷用",
    added: "2026-12-08"
  },
  {
    subject: "数学Ⅰ",
    unit: "数と式",
    order: 10,
    title: "因数分解とは？／たすき掛け",
    description: "そもそも因数分解は何のためにするのか、から始めて、x² に係数がある式をたすき掛けで因数分解する方法、答えの確かめ方までを学びます。",
    url: "https://docs.google.com/presentation/d/1LdYwkBwiSesluc5FHLQ8kZt_b8_q5SNXjvfbc69WUbk/edit?usp=sharing",
    added: "2026-09-24"
  },
  {
    subject: "数学Ⅰ",
    unit: "図形と計量",
    order: 10,
    title: "1÷0 はなぜダメなのか（tan90° の値が求められない理由）",
    description: "tan90° を求めようとすると 1÷0 が出てきます。割り算は「掛け算の逆」という約束から、0で割ると答えが1つに決まらない理由を確かめ、表と図でも tan90° に値がないことを見ていきます。",
    images: "slides/div-by-zero/",   // 元ファイル：図形と計量/1割る0とtan90度.pptx
    pages: 9,
    added: "2026-09-28"
  }
];
