// 数検2級ページ（kenken.html）のデータ。
//
// ・ichiji … 1次（計算技能）の練習プリント。file は PDF の場所（日本語のままでよい）
// ・niji   … 2次（数理技能）の練習プリント。空のあいだは「準備中」と表示されます
// ・order は小さい順に並びます（10刻み）。added は追加した日の記録
//   （トップの更新情報には自動では載らないので、知らせたいときは data/news.js に1行書く）
const KENKEN_DATA = {

  // 試験のあらまし（公式サイト 2026-11-30 確認）
  exams: [
    { name: "1次（計算技能）", time: "50分", count: "15問", pass: "全問題の70%程度", note: "答えだけを書く。電卓は使えない" },
    { name: "2次（数理技能）", time: "90分", count: "必須2題＋5題から3題を選択", pass: "全問題の60%程度", note: "考え方や途中の式も書く" }
  ],
  official: {
    title: "日本数学検定協会（2級の検定概要）",
    description: "出題の内容、試験日、申し込み方法は公式サイトで確かめましょう。",
    url: "https://www.su-gaku.net/suken/examination/summary/2q/"
  },

  ichiji: [
    { order: 10, title: "1次 模擬問題　第1回", note: "15問・50分／問題・解答用紙・解答と解説（6ページ）",
      file: "数検2級/数検2級_1次_模擬問題_第1回.pdf", added: "2026-11-30" }
  ],

  niji: []
};
