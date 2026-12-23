// 数学学習サイト 共通スクリプト
// data/*.js を読み込んだあとに読み込むこと。
// 科目・単元の一覧（CURRICULUM）と、教材データ（APP_DATA / PRINT_DATA / VIDEO_DATA / SLIDE_DATA）、
// お知らせ（NEWS_DATA）、勉強のヒント（TIPS_DATA）、数学いろいろ（TOPIC_DATA）から各ページを組み立てる。
(function(){
  'use strict';

  // 「数学Ⅰ」「数学I」「数学１」などの表記ゆれを吸収して比較する
  const norm = s => String(s == null ? '' : s).normalize('NFKC').replace(/\s+/g, '').toUpperCase();
  const esc = s => String(s == null ? '' : s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const param = k => new URLSearchParams(location.search).get(k) || '';

  const D = {
    curriculum: typeof CURRICULUM !== 'undefined' ? CURRICULUM : [],
    apps:       typeof APP_DATA   !== 'undefined' ? APP_DATA   : [],
    prints:     typeof PRINT_DATA !== 'undefined' ? PRINT_DATA : [],
    videos:     typeof VIDEO_DATA !== 'undefined' ? VIDEO_DATA : [],
    slides:     typeof SLIDE_DATA !== 'undefined' ? SLIDE_DATA : [],
    gems:       typeof GEM_DATA   !== 'undefined' ? GEM_DATA   : [],
    news:       typeof NEWS_DATA  !== 'undefined' ? NEWS_DATA  : [],
    tips:       typeof TIPS_DATA  !== 'undefined' ? TIPS_DATA  : [],
    topics:     typeof TOPIC_DATA !== 'undefined' ? TOPIC_DATA : []
  };

  // ---- 検索・集計 ----
  function findSubject(key){
    const k = norm(key);
    return D.curriculum.find(s => s.id === key || norm(s.name) === k) || null;
  }
  function findUnit(subject, key){
    const k = norm(key);
    return subject.units.find(u => u.id === key || norm(u.name) === k) || null;
  }
  function belongs(item, subject, unit){
    return norm(item.subject) === norm(subject.name) && (!unit || norm(item.unit) === norm(unit.name));
  }
  // 単元内の並び順：order（授業で扱う順番）が小さいものから。
  // order が無いものは、その後ろにデータの記載順で並ぶ。
  const byOrder = list => list
    .map((x, i) => ({ x, i }))
    .sort((a, b) => {
      const oa = (a.x.order === undefined || a.x.order === null) ? Infinity : a.x.order;
      const ob = (b.x.order === undefined || b.x.order === null) ? Infinity : b.x.order;
      return oa === ob ? a.i - b.i : oa - ob;
    })
    .map(e => e.x);
  const itemsFor = (list, subject, unit) => byOrder(list.filter(x => !x.common && belongs(x, subject, unit)));
  // どの単元でも使えるGEM（common: true）。kind:"hint" はヒント用、それ以外はふり返り用
  const commonGems = kind => byOrder(D.gems.filter(g => g.common && (kind === 'hint' ? g.kind === 'hint' : g.kind !== 'hint')));
  const hasCommonGem = () => D.gems.some(g => g.common);
  function counts(subject, unit){
    return {
      slides: itemsFor(D.slides, subject, unit).length,
      apps:   itemsFor(D.apps,   subject, unit).length,
      prints: itemsFor(D.prints, subject, unit).length,
      videos: itemsFor(D.videos, subject, unit).length,
      gems:   itemsFor(D.gems,   subject, unit).length
    };
  }
  const total = c => c.slides + c.apps + c.prints + c.videos + c.gems;
  const subjectUrl = s => 'subject.html?s=' + encodeURIComponent(s.id);
  const unitUrl = (s, u) => 'unit.html?s=' + encodeURIComponent(s.id) + '&u=' + encodeURIComponent(u.id);
  const topicId = i => 't' + (i + 1);

  function fmtDate(iso){
    const m = /^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/.exec(iso || '');
    if(!m) return esc(iso || '');
    return `${m[1]}年${+m[2]}月${+m[3]}日`;
  }
  function countText(c){
    const parts = [];
    if(c.slides) parts.push(`スライド ${c.slides}`);
    if(c.apps)   parts.push(`アプリ ${c.apps}`);
    if(c.prints) parts.push(`プリント ${c.prints}`);
    if(c.videos) parts.push(`動画 ${c.videos}`);
    if(c.gems)   parts.push(`GEM ${c.gems}`);
    return parts.join('・');
  }
  const snippet = (s, n) => { const t = String(s || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n) + '…' : t; };

  // ---- カードの描画 ----
  function appCard(a){
    // thumb（中身の絵）があるアプリは、絵つきカード。説明はカーソルを合わせると絵の上に浮かび上がる
    // （スマホ・タブレットなど、カーソルの無い端末では、題名の下に2行だけ見せる）
    if(a.thumb) return `<a class="card app-thumb-card" href="${esc(a.file)}">
      <span class="thumb"><img src="${esc(a.thumb)}" alt="" loading="lazy" width="640" height="400"></span>
      <span class="body">
        <span class="tag">${esc(a.tag || 'アプリ')}</span>
        <h3>${esc(a.title)}</h3>
        ${a.description ? `<p class="desc">${esc(a.description)}</p>` : ''}
      </span>
    </a>`;
    return `<a class="card" href="${esc(a.file)}">
      <span class="tag">${esc(a.tag || 'アプリ')}</span>
      <h3>${esc(a.title)}</h3>
      ${a.description ? `<p>${esc(a.description)}</p>` : ''}
    </a>`;
  }
  function printCard(p){
    const label = `${p.title}（PDFファイル、新しいタブで開きます）`;
    return `<a class="card" href="${esc(encodeURI(p.file))}" target="_blank" rel="noopener" aria-label="${esc(label)}">
      <span class="tag">PDF</span>
      <h3>${esc(p.title)}</h3>
      ${p.note ? `<p>${esc(p.note)}</p>` : ''}
    </a>`;
  }
  // プリントはコンパクトな行で並べる。answer があれば同じ行の右端に「解答」ボタンを出す（2026-10-22）
  function printRow(p){
    const label = `${p.title}（PDFファイル、新しいタブで開きます）`;
    const ans = p.answer ? `<a class="pr-ans" href="${esc(encodeURI(p.answer))}" target="_blank" rel="noopener" aria-label="${esc(p.title + 'の解答（PDFファイル、新しいタブで開きます）')}">解答</a>` : '';
    return `<li class="pr-row">
      <a class="pr-main" href="${esc(encodeURI(p.file))}" target="_blank" rel="noopener" aria-label="${esc(label)}">
        <span class="pr-tag">PDF</span>
        <span class="pr-text"><span class="pr-title">${esc(p.title)}</span>${p.note ? `<span class="pr-note">${esc(p.note)}</span>` : ''}</span>
      </a>${ans}
    </li>`;
  }
  function printListOr(items, emptyText){
    if(!items.length) return `<div class="placeholder">${esc(emptyText)}</div>`;
    return `<ul class="print-list">${items.map(printRow).join('')}</ul>`;
  }
  function gemCard(g){
    const label = `${g.title}（Geminiが新しいタブで開きます）`;
    return `<a class="card" href="${esc(g.url)}" target="_blank" rel="noopener" aria-label="${esc(label)}">
      <span class="tag">${g.kind === 'hint' ? 'ヒント' : 'GEM'}</span>
      <h3>${esc(g.title)}</h3>
      ${g.description ? `<p>${esc(g.description)}</p>` : ''}
    </a>`;
  }
  // 参考動画
  //  ・youtubeId … YouTubeを埋め込み再生
  //  ・file（＋poster）… サイトに置いた短い動画ファイル（videos/ フォルダ）をそのまま再生
  function videoCard(v){
    const src = v.file
      ? `data-file="${esc(encodeURI(v.file))}"`
      : `data-yid="${esc(v.youtubeId)}"`;
    const img = v.file
      ? (v.poster ? `<img class="contain" src="${esc(encodeURI(v.poster))}" alt="" loading="lazy">` : '')
      : `<img src="https://img.youtube.com/vi/${esc(v.youtubeId)}/hqdefault.jpg" alt="" loading="lazy">`;
    return `<div class="video-card">
      <div class="video-thumb" ${src} data-title="${esc(v.title)}" role="button" tabindex="0" aria-label="動画を再生：${esc(v.title)}">
        ${img}
        <span class="play-badge" aria-hidden="true"><span>▶</span></span>
      </div>
      <h3>${esc(v.title)}</h3>
      ${v.note ? `<p>${esc(v.note)}</p>` : ''}
    </div>`;
  }
  // Googleスライドの共有リンクから、ページ内に埋め込む用のURLと、全画面で開く用のURLを作る
  function slideUrls(url){
    const m = /\/presentation\/d\/([\w-]+)/.exec(url || '');
    if(!m) return { embed: '', open: url || '' };
    const base = 'https://docs.google.com/presentation/d/' + m[1];
    return { embed: base + '/embed?start=false&loop=false', open: base + '/present' };
  }
  // 授業スライド
  //  ・url（Googleスライド）… 表紙 → クリックでページ内に埋め込み表示
  //  ・images＋pages（PowerPointから書き出した画像）… 1枚目を最初から表示し、◀ ▶ でページ送り
  //  ・file（このサイトに置いたHTMLのスライド）… 表紙をクリックでスライドを開く。pdf があれば下に「まとめPDF」ボタン
  function slideCard(sl){
    if(sl.images) return imageSlideCard(sl);
    if(sl.file) return htmlSlideCard(sl);
    const u = slideUrls(sl.url);
    return `<div class="video-card slide-card">
      <div class="video-thumb slide-thumb" data-embed="${esc(u.embed)}" data-title="${esc(sl.title)}" role="button" tabindex="0" aria-label="スライドを表示：${esc(sl.title)}">
        <span class="slide-cover" aria-hidden="true"><span class="slide-kicker">授業スライド</span><span class="slide-title">${esc(sl.title)}</span></span>
        <span class="play-badge" aria-hidden="true"><span>▶</span></span>
      </div>
      <h3>${esc(sl.title)}</h3>
      ${sl.description ? `<p>${esc(sl.description)}</p>` : ''}
      <p class="slide-open"><a href="${esc(u.open)}" target="_blank" rel="noopener">全画面で見る（新しいタブで開きます）</a></p>
    </div>`;
  }
  function htmlSlideCard(sl){
    const pdf = sl.pdf ? `<a class="pr-row slide-pdf" href="${esc(encodeURI(sl.pdf))}" target="_blank" rel="noopener" aria-label="${esc((sl.pdfTitle || 'まとめ') + '（PDFファイル、新しいタブで開きます）')}">
        <span class="pr-main"><span class="pr-tag">PDF</span><span class="pr-text"><span class="pr-title">${esc(sl.pdfTitle || 'まとめPDF')}</span>${sl.pdfNote ? `<span class="pr-note">${esc(sl.pdfNote)}</span>` : ''}</span></span>
      </a>` : '';
    return `<div class="video-card slide-card">
      <a class="video-thumb slide-thumb slide-link" href="${esc(encodeURI(sl.file))}" aria-label="スライドを開く：${esc(sl.title)}">
        ${sl.cover ? `<img class="slide-cover-img" src="${esc(encodeURI(sl.cover))}" alt="" loading="lazy">`
          : `<span class="slide-cover" aria-hidden="true"><span class="slide-kicker">授業スライド</span><span class="slide-title">${esc(sl.title)}</span></span>`}
        <span class="play-badge" aria-hidden="true"><span>▶</span></span>
      </a>
      <h3>${esc(sl.title)}</h3>
      ${sl.description ? `<p>${esc(sl.description)}</p>` : ''}
      <p class="slide-open"><a href="${esc(encodeURI(sl.file))}">スライドを開く</a>（← → キーでページ送り、F キーで全画面）</p>
      ${pdf}
    </div>`;
  }
  // images は画像を入れたフォルダ（例 "slides/div-by-zero/"）。中身は 01.png, 02.png … と連番にしておく
  const slideImages = sl => Array.from({ length: sl.pages || 0 }, (_, i) => sl.images.replace(/\/?$/, '/') + String(i + 1).padStart(2, '0') + '.png');
  function imageSlideCard(sl){
    const imgs = slideImages(sl);
    return `<div class="video-card slide-card">
      <div class="slide-viewer" data-images="${esc(JSON.stringify(imgs))}" data-title="${esc(sl.title)}" tabindex="0" role="region" aria-roledescription="スライド" aria-label="${esc(sl.title)}（左右の矢印キーでページ送り）">
        <div class="slide-stage"><img src="${esc(encodeURI(imgs[0] || ''))}" alt="${esc(sl.title)} 1ページ目"></div>
        <div class="slide-controls">
          <button type="button" class="slide-btn" data-act="prev" aria-label="前のページ">◀</button>
          <span class="slide-count" aria-live="polite">1 / ${imgs.length}</span>
          <button type="button" class="slide-btn" data-act="next" aria-label="次のページ">▶</button>
          <button type="button" class="slide-btn slide-fs" data-act="fs">全画面</button>
        </div>
      </div>
      <h3>${esc(sl.title)}</h3>
      ${sl.description ? `<p>${esc(sl.description)}</p>` : ''}
    </div>`;
  }
  function bindImageSlides(root){
    root.querySelectorAll('.slide-viewer').forEach(v => {
      const imgs = JSON.parse(v.dataset.images || '[]');
      const img = v.querySelector('img'), count = v.querySelector('.slide-count');
      const prev = v.querySelector('[data-act="prev"]'), next = v.querySelector('[data-act="next"]'), fs = v.querySelector('[data-act="fs"]');
      let i = 0;
      const go = n => {
        i = Math.max(0, Math.min(imgs.length - 1, n));
        img.src = encodeURI(imgs[i]);
        img.alt = `${v.dataset.title} ${i + 1}ページ目`;
        count.textContent = `${i + 1} / ${imgs.length}`;
        prev.disabled = i === 0;
        next.disabled = i === imgs.length - 1;
        if(imgs[i + 1]) (new Image()).src = encodeURI(imgs[i + 1]); // 次のページを先読み
      };
      prev.addEventListener('click', () => go(i - 1));
      next.addEventListener('click', () => go(i + 1));
      // 画像の右半分をタップで次へ、左半分で前へ
      img.addEventListener('click', e => { const r = img.getBoundingClientRect(); go(e.clientX - r.left > r.width / 2 ? i + 1 : i - 1); });
      v.addEventListener('keydown', e => {
        if(e.key === 'ArrowRight'){ e.preventDefault(); go(i + 1); }
        if(e.key === 'ArrowLeft'){ e.preventDefault(); go(i - 1); }
      });
      // 全画面（iPhone の Safari など、対応していない端末ではボタンを出さない）
      if(v.requestFullscreen && document.fullscreenEnabled){
        fs.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : v.requestFullscreen());
        document.addEventListener('fullscreenchange', () => { fs.textContent = document.fullscreenElement === v ? '全画面を終了' : '全画面'; });
      } else {
        fs.hidden = true;
      }
      go(0);
    });
  }
  function bindSlideThumbs(root){
    bindImageSlides(root);
    root.querySelectorAll('.slide-thumb').forEach(el => {
      const show = () => {
        if(!el.dataset.embed || el.classList.contains('is-open')) return;
        el.classList.add('is-open');
        el.removeAttribute('role'); el.removeAttribute('tabindex'); el.removeAttribute('aria-label');
        el.innerHTML = `<iframe src="${esc(el.dataset.embed)}" title="${esc(el.dataset.title)}" allowfullscreen></iframe>`;
      };
      el.addEventListener('click', show);
      el.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); show(); } });
    });
  }
  function bindVideoThumbs(root){
    root.querySelectorAll('.video-thumb:not(.slide-thumb)').forEach(el => {
      const play = () => {
        if(el.dataset.file){
          el.innerHTML = `<video src="${esc(el.dataset.file)}" controls autoplay playsinline preload="auto" title="${esc(el.dataset.title)}"></video>`;
          return;
        }
        el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(el.dataset.yid)}?autoplay=1" title="${esc(el.dataset.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      };
      el.addEventListener('click', play);
      el.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); play(); } });
    });
  }
  function gridOr(items, renderer, emptyText){
    if(!items.length) return `<div class="placeholder">${esc(emptyText)}</div>`;
    return `<div class="grid">${items.map(renderer).join('')}</div>`;
  }
  function breadcrumb(el, items){
    el.innerHTML = items.map((it, i) => {
      const last = i === items.length - 1;
      const s = last ? `<span aria-current="page">${esc(it.name)}</span>` : `<a href="${esc(it.url)}">${esc(it.name)}</a>`;
      return i ? `<span class="sep" aria-hidden="true">›</span>${s}` : s;
    }).join('');
  }

  // ---- 更新情報（教材の added からの自動生成 ＋ 手書きのお知らせ） ----
  function updates(limit){
    const groups = new Map();
    const add = (arr, label) => arr.forEach(x => {
      if(!x.added || x.common) return;
      const s = findSubject(x.subject);
      const u = s ? findUnit(s, x.unit) : null;
      const key = `${x.added}|${s ? s.id : x.subject}|${u ? u.id : x.unit}`;
      if(!groups.has(key)) groups.set(key, { date: x.added, s, u, rawS: x.subject, rawU: x.unit, kinds: new Map() });
      const g = groups.get(key);
      g.kinds.set(label, (g.kinds.get(label) || 0) + 1);
    });
    add(D.slides, 'スライド'); add(D.apps, 'アプリ'); add(D.prints, 'プリント'); add(D.videos, '動画'); add(D.gems, '振り返りGEM');

    const list = [];
    groups.forEach(g => {
      const where = g.s ? `${g.s.name}「${g.u ? g.u.name : g.rawU}」` : `${g.rawS}「${g.rawU}」`;
      const parts = [];
      g.kinds.forEach((n, label) => parts.push(`${label}${n}件`));
      list.push({
        date: g.date, kind: '教材追加', notice: false,
        text: `${where}に${parts.join('・')}を追加しました`,
        url: (g.s && g.u) ? unitUrl(g.s, g.u) : (g.s ? subjectUrl(g.s) : '')
      });
    });
    // どの単元でも使えるGEMは、追加日と種類（ヒント／振り返り）ごとにまとめる
    const commonByDate = new Map();
    D.gems.filter(g => g.common && g.added).forEach(g => {
      const key = `${g.added}|${g.kind === 'hint' ? 'ヒント用のAI' : '振り返りGEM'}`;
      commonByDate.set(key, (commonByDate.get(key) || 0) + 1);
    });
    commonByDate.forEach((n, key) => {
      const [date, label] = key.split('|');
      list.push({
        date, kind: '教材追加', notice: false,
        text: `どの単元でも使える「${label}」を${n}件追加しました`, url: 'furikaeri.html'
      });
    });
    D.topics.forEach((t, i) => {
      if(!t.added) return;
      list.push({ date: t.added, kind: '数学いろいろ', notice: false, text: `「${t.title}」を追加しました`, url: 'iroiro.html#' + topicId(i) });
    });
    D.news.forEach(n => list.push({ date: n.date, kind: 'お知らせ', notice: true, text: n.text, url: n.url || '' }));
    list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    return limit ? list.slice(0, limit) : list;
  }
  function renderNews(id, limit){
    const el = document.getElementById(id);
    const items = updates(limit);
    if(!items.length){ el.innerHTML = '<li><span class="news-text">まだ更新情報はありません。</span></li>'; return; }
    el.innerHTML = items.map(it => `<li>
      <time datetime="${esc(it.date)}">${fmtDate(it.date)}</time>
      <span class="news-kind${it.notice ? ' notice' : ''}">${esc(it.kind)}</span>
      <span class="news-text">${it.url ? `<a href="${esc(it.url)}">${esc(it.text)}</a>` : esc(it.text)}</span>
    </li>`).join('');
  }

  // ---- トップページ ----
  // 科目ボタンのアイコン（科目の内容に合わせたもの）
  const SVG_OPEN = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  const ICONS = {
    // 数学Ⅰ：2次関数（座標軸と放物線）
    math1: SVG_OPEN + '<path d="M6 36h36M14 42V6"/><path d="M38 33l4 3-4 3M11 10l3-4 3 4"/><path d="M9 11q15 42 30 0"/></svg>',
    // 数学A：場合の数と確率（サイコロ）
    mathA: SVG_OPEN + '<rect x="9" y="9" width="30" height="30" rx="6"/><g fill="currentColor" stroke="none"><circle cx="17" cy="17" r="2.4"/><circle cx="31" cy="17" r="2.4"/><circle cx="24" cy="24" r="2.4"/><circle cx="17" cy="31" r="2.4"/><circle cx="31" cy="31" r="2.4"/></g></svg>',
    // 数学Ⅱ：三角関数（正弦波）
    math2: SVG_OPEN + '<path d="M6 24h36"/><path d="M6 24c4-18 8-18 12 0s8 18 12 0 8-18 12 0"/></svg>',
    // 数学B：数列（Σ）― 本物の∑は「中央の頂点が右（幅の約60%）」を向き、2本の斜線は横棒の左端につながる。逆にすると鏡文字になる
    mathB: SVG_OPEN + '<path d="M35 9H13l13 15-13 15h22"/></svg>',
    // 数学Ⅲ：微分・積分（∫）
    math3: SVG_OPEN + '<path d="M32 10c-2-4-9-4-9 2v24c0 6-7 6-9 2"/><path d="M34 34h4M10 14h4" stroke-width="1.6"/></svg>',
    // 数学C：ベクトル（矢印）
    mathC: SVG_OPEN + '<path d="M10 38L38 12"/><path d="M30 12h8v8"/><path d="M10 38h28"/><path d="M33 33l5 5-5 5"/><circle cx="10" cy="38" r="2" fill="currentColor" stroke="none"/></svg>'
  };
  function renderHeroButtons(id){
    const el = document.getElementById(id);
    const subjects = D.curriculum.map(s => {
      const t = total(counts(s, null));
      return `<a class="hero-btn${t ? '' : ' soon'}" href="${subjectUrl(s)}">
        <span class="icon">${ICONS[s.id] || ''}</span>
        <span class="label">
          <span class="name">${esc(s.name)}</span>
          <span class="meta">${t ? `教材 ${t}件` : '準備中'}</span>
        </span>
        <span class="chev" aria-hidden="true">›</span>
      </a>`;
    });
    if(hasCommonGem()) subjects.push(`<a class="hero-btn iroiro" href="furikaeri.html">
      <span class="label">
        <span class="name">AI学習サポート</span>
        <span class="meta">どの単元でも使える・AIがヒントとふり返りを手伝う</span>
      </span>
      <span class="chev" aria-hidden="true">›</span>
    </a>`);
    subjects.push(`<a class="hero-btn iroiro" href="nyushi.html">
      <span class="label">
        <span class="name">入試問題</span>
        <span class="meta">共通テスト・大学別の過去問への入り口</span>
      </span>
      <span class="chev" aria-hidden="true">›</span>
    </a>`);
    subjects.push(`<a class="hero-btn iroiro" href="kenken.html">
      <span class="label">
        <span class="name">数検</span>
        <span class="meta">2級・準2級　1次・2次の模擬問題と公式まとめ</span>
      </span>
      <span class="chev" aria-hidden="true">›</span>
    </a>`);
    subjects.push(`<a class="hero-btn iroiro" href="apps/math-dungeon.html">
      <span class="label">
        <span class="name">数学ダンジョン</span>
        <span class="meta">単元をまたいで復習・3Dの迷宮を歩いて問題を解く</span>
      </span>
      <span class="chev" aria-hidden="true">›</span>
    </a>`);
    subjects.push(`<a class="hero-btn iroiro" href="iroiro.html">
      <span class="label">
        <span class="name">数学いろいろ</span>
        <span class="meta">読みもの・面白い話題</span>
      </span>
      <span class="chev" aria-hidden="true">›</span>
    </a>`);
    el.innerHTML = subjects.join('');
  }
  function renderSubjectGrid(id){
    const el = document.getElementById(id);
    el.innerHTML = D.curriculum.map(s => {
      const t = total(counts(s, null));
      return `<a class="card subject-card${t ? '' : ' muted'}" href="${subjectUrl(s)}">
        <span class="tag">${s.units.length}単元</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.description || '')}</p>
        <span class="meta">${t ? `教材 ${t}件` : '準備中'}</span>
      </a>`;
    }).join('');
  }
  function renderTips(id){
    const el = document.getElementById(id);
    if(!D.tips.length){ el.innerHTML = '<div class="placeholder">準備中</div>'; return; }
    el.innerHTML = D.tips.map(t => `<div class="tip-card"><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p></div>`).join('');
  }

  // ---- 数学いろいろ ----
  const topicsNewestFirst = () => D.topics.map((t, i) => ({ t, i })).sort((a, b) => String(b.t.added || '').localeCompare(String(a.t.added || '')));
  function renderTopicsTeaser(id, limit){
    const el = document.getElementById(id);
    const items = topicsNewestFirst().slice(0, limit || 3);
    if(!items.length){ el.innerHTML = '<div class="placeholder">面白い数学の話題や、参考になる情報をここに集めていきます。</div>'; return; }
    el.innerHTML = `<div class="grid">${items.map(({ t, i }) => `<a class="card" href="iroiro.html#${topicId(i)}">
      <span class="tag">読みもの</span>
      <h3>${esc(t.title)}</h3>
      <p>${esc(snippet(t.body, 60))}</p>
    </a>`).join('')}</div>`;
  }
  function renderTopicsPage(id){
    const el = document.getElementById(id);
    const items = topicsNewestFirst();
    if(!items.length){ el.innerHTML = '<div class="placeholder">まだ記事はありません。面白い数学の話題や、参考になる情報をここに集めていきます。</div>'; return; }
    el.innerHTML = items.map(({ t, i }) => `<article class="topic" id="${topicId(i)}">
      <h2>${esc(t.title)}</h2>
      ${t.added ? `<time datetime="${esc(t.added)}">${fmtDate(t.added)}</time>` : ''}
      <p>${esc(t.body)}</p>
      ${t.url ? (/^https?:/.test(t.url)
        ? `<p class="topic-link"><a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.urlLabel || t.url)}（新しいタブで開きます）</a></p>`
        : `<p class="topic-link"><a href="${esc(t.url)}">${esc(t.urlLabel || t.url)} →</a></p>`) : ''}
    </article>`).join('');
  }

  // ---- 見出しの横の小さな図（ページを開いたとき一度だけ線が描かれる） ----
  // 単元ごとの図。無い単元は科目のアイコンを使う。線を描く演出のため、各要素に pathLength="1" を自動で付ける
  const UNIT_FIGS = {
    'kazu-shiki':      '<rect x="8" y="8" width="32" height="32" rx="2"/><path d="M28 8v32M8 28h32"/>',
    'shugo-meidai':    '<circle cx="19" cy="24" r="12"/><circle cx="29" cy="24" r="12"/>',
    'nijikansu':       '<path d="M6 38h36M24 44V4"/><path d="M10 8q14 48 28 0"/>',
    'zukei-keiryo':    '<path d="M8 38h32L8 14z"/><path d="M30 38A10 10 0 0 1 32 32"/><path d="M8 33h5v5"/>',
    'data-bunseki':    '<path d="M6 40h36"/><path d="M11 40V27M19 40V16M27 40V21M35 40V10"/>',
    'zukei-seishitsu': '<circle cx="24" cy="24" r="15"/><path d="M24 9L37 31.5H11z"/>',
    'baai-kakuritsu':  '<path d="M7 24L21 13M7 24L21 35"/><path d="M21 13L39 7M21 13L39 19M21 35L39 29M21 35L39 41"/>',
    'fukusosu-hoteishiki': '<path d="M6 32h36M16 44V4"/><path d="M16 32L34 12"/><circle cx="34" cy="12" r="2.5"/>',
    'zukei-hoteishiki':'<path d="M6 40h36M10 44V4"/><circle cx="27" cy="21" r="10"/><path d="M12 38L44 8"/>',
    'sankaku-kansu':   '<path d="M6 24h36M24 42V6"/><circle cx="24" cy="24" r="14"/><path d="M24 24L35.2 15.6V24"/>',
    'shisu-taisu':     '<path d="M6 40h36M12 44V4"/><path d="M6 38C24 37 32 31 40 6"/>',
    'bibun-sekibun':   '<path d="M8 36C16 6 32 6 40 36"/><path d="M10 13.5h28"/><circle cx="24" cy="13.5" r="2.5"/>',
    'suretsu':         '<path d="M8 40V35M16 40V29M24 40V23M32 40V16M40 40V8"/>',
    'tokei-suisoku':   '<path d="M4 40h40"/><path d="M4 39C14 39 16 10 24 10S34 39 44 39"/><path d="M24 40V10"/>',
    'kyokugen':        '<path d="M6 40h36M10 44V4"/><path d="M14 6C16 28 24 33 42 34"/>',
    'bibunho':         '<path d="M8 36C16 6 32 6 40 36"/><path d="M10 13.5h28"/><circle cx="24" cy="13.5" r="2.5"/>',
    'sekibunho':       '<path d="M6 40h36"/><path d="M8 32C18 8 30 8 40 22"/><path d="M16 40V20M22 40V15M28 40V14M34 40V16"/>',
    'kyokusen-fukuso': '<path d="M4 24h40M24 42V6"/><ellipse cx="24" cy="24" rx="17" ry="10"/>'
  };
  function titleFigure(s, u){
    let svg = (u && UNIT_FIGS[u.id]) ? SVG_OPEN + UNIT_FIGS[u.id] + '</svg>' : (ICONS[s.id] || '');
    if(!svg) return '';
    svg = svg.replace(/<(path|circle|rect|ellipse)(?![^>]*pathLength)/g, '<$1 pathLength="1"');
    return `<span class="title-fig" aria-hidden="true">${svg}</span>`;
  }
  function setTitle(el, text, fig){
    if(!fig){ el.textContent = text; return; }
    el.classList.add('has-fig');
    el.innerHTML = `${fig}<span>${esc(text)}</span>`;
  }

  // ---- カードがスクロールでふわっと現れる（「動きを減らす」設定のときは何もしない） ----
  function initReveal(){
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce || !('IntersectionObserver' in window)) return;
    const els = document.querySelectorAll('.wrap .card, .wrap .tip-card, .wrap .video-card, .wrap .pr-row, .wrap .ex-row, .wrap .news-list li');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if(!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => {
      const i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--rv-delay', Math.min(i, 5) * 60 + 'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
  }
  document.addEventListener('DOMContentLoaded', initReveal);

  // ---- ヘッダーの「科目から探す」：マウスを合わせると、科目と単元の一覧が出る ----
  // スマホ（マウスがない端末）では今までどおり、押すとトップの科目一覧へ移動する。
  function initSubjectMenu(){
    if(!D.curriculum.length) return;
    const link = [...document.querySelectorAll('.site-nav a')].find(a => /#subjects$/.test(a.getAttribute('href') || ''));
    if(!link) return;
    const curS = param('s'), curU = param('u');
    const cols = D.curriculum.map(s => {
      const units = s.units.map(u => {
        const n = total(counts(s, u));
        const cur = (curS === s.id && curU === u.id) ? ' aria-current="page"' : '';
        return `<li><a href="${unitUrl(s, u)}"${cur}${n ? '' : ' class="empty"'}>${esc(u.name)}${n ? '' : '<small>準備中</small>'}</a></li>`;
      }).join('');
      return `<div class="mega-col"><a class="mega-subj" href="${subjectUrl(s)}">${esc(s.name)}</a><ul>${units}</ul></div>`;
    }).join('');
    const wrap = document.createElement('span');
    wrap.className = 'nav-menu';
    link.parentNode.insertBefore(wrap, link);
    wrap.appendChild(link);
    wrap.insertAdjacentHTML('beforeend',
      `<nav class="nav-mega" aria-label="科目・単元の一覧"><div class="mega-inner">${cols}</div></nav>`);
    // Esc で閉じる（マウスが離れる・フォーカスが外れると元に戻る）
    wrap.addEventListener('keydown', e => {
      if(e.key === 'Escape'){ wrap.classList.add('shut'); link.focus(); }
    });
    wrap.addEventListener('mouseleave', () => wrap.classList.remove('shut'));
    wrap.addEventListener('focusout', e => { if(!wrap.contains(e.relatedTarget)) wrap.classList.remove('shut'); });
  }
  document.addEventListener('DOMContentLoaded', initSubjectMenu);

  // ---- 科目ページ・単元ページ ----
  function renderSubjectPage(){
    const s = findSubject(param('s'));
    const crumb = document.getElementById('crumb');
    const title = document.getElementById('title');
    const lead  = document.getElementById('lead');
    const grid  = document.getElementById('unitGrid');
    if(!s){
      document.title = '見つかりません｜数学学習サイト';
      breadcrumb(crumb, [{ name:'トップ', url:'index.html' }, { name:'見つかりません' }]);
      title.textContent = '科目が見つかりません';
      lead.innerHTML = '<a href="index.html">トップページに戻る</a>';
      grid.innerHTML = '';
      return;
    }
    document.title = `${s.name}｜数学学習サイト`;
    breadcrumb(crumb, [{ name:'トップ', url:'index.html' }, { name:s.name }]);
    setTitle(title, s.name, titleFigure(s, null));
    lead.textContent = s.description || '';
    grid.innerHTML = s.units.map((u, i) => {
      const c = counts(s, u), t = total(c);
      return `<a class="card${t ? '' : ' muted'}" href="${unitUrl(s, u)}">
        <span class="tag">単元${i + 1}</span>
        <h3>${esc(u.name)}</h3>
        <span class="meta">${t ? esc(countText(c)) : '<span class="badge-soon">準備中</span>'}</span>
      </a>`;
    }).join('');
  }
  function renderUnitPage(){
    const s = findSubject(param('s'));
    const u = s ? findUnit(s, param('u')) : null;
    const crumb = document.getElementById('crumb');
    const title = document.getElementById('title');
    const label = document.getElementById('subjectLabel');
    const secA = document.getElementById('appSection');
    const secP = document.getElementById('printSection');
    const secV = document.getElementById('videoSection');
    const nav  = document.getElementById('unitNav');
    if(!s || !u){
      document.title = '見つかりません｜数学学習サイト';
      breadcrumb(crumb, [{ name:'トップ', url:'index.html' }, { name:'見つかりません' }]);
      title.textContent = '単元が見つかりません';
      label.innerHTML = '<a href="index.html">トップページに戻る</a>';
      [secA, secP, secV, nav].forEach(e => e.innerHTML = '');
      return;
    }
    document.title = `${u.name}｜${s.name}｜数学学習サイト`;
    breadcrumb(crumb, [{ name:'トップ', url:'index.html' }, { name:s.name, url:subjectUrl(s) }, { name:u.name }]);
    label.innerHTML = `<a href="${subjectUrl(s)}">${esc(s.name)}</a>`;
    setTitle(title, u.name, titleFigure(s, u));
    const apps = itemsFor(D.apps, s, u);
    secA.innerHTML = (apps.some(a => a.thumb) ? '<p class="thumb-hint">カードにカーソルを合わせると、どんなアプリか説明が出ます。</p>' : '')
      + gridOr(apps, appCard, 'この単元のアプリは準備中です。');
    secP.innerHTML = printListOr(itemsFor(D.prints, s, u), 'この単元のプリントは準備中です。');
    secV.innerHTML = gridOr(itemsFor(D.videos, s, u), videoCard, 'この単元の参考動画は準備中です。');
    bindVideoThumbs(secV);
    // 授業スライドは、スライドがある単元だけ欄ごと表示する
    const slideWrap = document.getElementById('slideWrap');
    const slides = itemsFor(D.slides, s, u);
    if(slideWrap){
      slideWrap.hidden = !slides.length;
      const secS = document.getElementById('slideSection');
      secS.innerHTML = slides.length ? gridOr(slides, slideCard, '') : '';
      bindSlideThumbs(secS);
    }
    // 振り返りGEMは、GEMがある単元だけ欄ごと表示する
    const gemWrap = document.getElementById('gemWrap');
    const gems = itemsFor(D.gems, s, u);
    if(gemWrap){
      gemWrap.hidden = !gems.length;
      document.getElementById('gemSection').innerHTML = gems.length ? gridOr(gems, gemCard, '') : '';
    }
    const furikaeriLink = document.getElementById('furikaeriLink');
    if(furikaeriLink) furikaeriLink.hidden = !hasCommonGem();
    renderJumpLinks(s, u);
    const i = s.units.indexOf(u);
    const prev = s.units[i - 1], next = s.units[i + 1];
    nav.innerHTML = `<span>${prev ? `<a href="${unitUrl(s, prev)}">← ${esc(prev.name)}</a>` : ''}</span>
      <span>${next ? `<a href="${unitUrl(s, next)}">${esc(next.name)} →</a>` : ''}</span>`;
  }

  // 単元ページの上に「アプリ 6」「プリント 4」などの目次を出し、下の欄へすぐ移れるようにする。
  // 教材がある欄が2つ以上のときだけ出す。
  function renderJumpLinks(s, u){
    const lead = document.querySelector('.page-lead');
    if(!lead) return;
    const c = counts(s, u);
    const items = [
      ['slideSection', '授業スライド', c.slides],
      ['appSection',   'アプリ',       c.apps],
      ['printSection', 'プリント',     c.prints],
      ['videoSection', '動画',         c.videos],
      ['gemSection',   '振り返りGEM',  c.gems]
    ].filter(x => x[2]);
    if(items.length < 2) return;
    lead.insertAdjacentHTML('afterend', `<nav class="jump-nav" aria-label="このページの目次">${items.map(([id, name, n]) =>
      `<a href="#${id}">${name}<span>${n}</span></a>`).join('')}</nav>`);
    items.forEach(([id]) => document.getElementById(id).closest('.section').classList.add('jump-target'));
    lead.nextElementSibling.addEventListener('click', e => {
      const a = e.target.closest('a');
      if(!a) return;
      e.preventDefault();
      document.getElementById(a.hash.slice(1)).closest('.section').scrollIntoView();
    });
  }

  // ---- AI学習サポートページ ----
  function renderFurikaeriPage(){
    // 問題を解いているときに使うGEM（無ければ欄ごと非表示）
    const hints = commonGems('hint');
    document.getElementById('hintWrap').hidden = !hints.length;
    document.getElementById('hintGems').innerHTML = hints.length ? `<div class="grid">${hints.map(gemCard).join('')}</div>` : '';
    // 学習をふり返るときに使うGEM
    document.getElementById('commonGems').innerHTML = gridOr(commonGems(), gemCard, '振り返りGEMは準備中です。');
    // 単元専用のGEMがある単元へのリンク（カリキュラムの順）
    const cards = [];
    D.curriculum.forEach(s => s.units.forEach(u => {
      const n = itemsFor(D.gems, s, u).length;
      if(n) cards.push(`<a class="card" href="${unitUrl(s, u)}">
        <span class="tag">${esc(s.name)}</span>
        <h3>${esc(u.name)}</h3>
        <span class="meta">振り返りGEM ${n}件</span>
      </a>`);
    }));
    document.getElementById('unitGemWrap').hidden = !cards.length;
    document.getElementById('unitGems').innerHTML = cards.length ? `<div class="grid">${cards.join('')}</div>` : '';
  }

  // ---- 入試問題ページ（nyushi.html）。データは data/exams.js ----
  // PDFそのものは置かず、公式ページへのリンクと、校内限定フォルダ（Googleドライブ）へのリンクだけを出す
  function renderNyushiPage(){
    const E = typeof EXAM_DATA !== 'undefined' ? EXAM_DATA : null;
    if(!E) return;
    const ext = (url, text, cls, label) =>
      `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(label + '（新しいタブで開きます）')}">${esc(text)}</a>`;
    const driveBtn = (url, name) => url
      ? ext(url, '校内限定フォルダ', 'ex-btn ex-drive', name + 'の校内限定フォルダ')
      : `<span class="ex-btn ex-soon">校内限定フォルダ（準備中）</span>`;
    const linkCard = (c, tag) => `<a class="card" href="${esc(c.url)}" target="_blank" rel="noopener" aria-label="${esc(c.title + '（新しいタブで開きます）')}">
        <span class="tag">${esc(tag)}</span>
        <h3>${esc(c.title)}</h3>
        ${c.description ? `<p>${esc(c.description)}</p>` : ''}
      </a>`;

    // 共通テスト・センター試験
    const k = E.kyotsu;
    document.getElementById('kyotsuOfficial').innerHTML = `<div class="grid wide">${linkCard(k.official, '公式')}</div>`;
    document.getElementById('kyotsuHave').innerHTML = `
      <div class="ex-box">
        <div class="ex-box-head">
          <h3>校内限定フォルダにある資料</h3>
          ${driveBtn(E.drive.kyotsu, '共通テスト・センター試験')}
        </div>
        <ul class="ex-years">${k.have.map(h => `<li><span class="ex-year">${esc(h.year)}</span><span class="ex-exam">${esc(h.exam)}</span><span class="ex-items">${esc(h.items)}</span></li>`).join('')}</ul>
      </div>`;

    // 大学別
    document.getElementById('univList').innerHTML = `<ul class="ex-list">${E.universities.map(u => `<li class="ex-row">
        <span class="ex-text"><span class="ex-name">${esc(u.name)}</span><span class="ex-note">校内限定フォルダ：${esc(u.have)}</span></span>
        <span class="ex-btns">
          ${u.official ? ext(u.official, '大学の公式ページ', 'ex-btn', u.name + 'の公式ページ') : `<span class="ex-btn ex-soon">公式の公開なし</span>`}
          ${driveBtn(u.drive || E.drive.daigaku, u.name)}
        </span>
      </li>`).join('')}</ul>`;

    // 予備校
    document.getElementById('yobikoList').innerHTML = `<div class="grid">${E.yobiko.map(y => linkCard(y, '予備校')).join('')}</div>`;
  }

  // ---- 数検2級ページ（kenken.html）。データは data/kenken.js ----
  function renderKenkenPage(){
    const ALL = typeof KENKEN_DATA !== 'undefined' ? KENKEN_DATA : null;
    if(!ALL) return;
    // 級の切り替え：kenken.html は2級，kenken.html?g=j2 は準2級
    const g = ALL[param('g')] ? param('g') : '2';
    const K = ALL[g];
    const urlOf = key => key === '2' ? 'kenken.html' : `kenken.html?g=${encodeURIComponent(key)}`;
    document.getElementById('kkTabs').innerHTML = Object.keys(ALL).map(key =>
      `<a href="${urlOf(key)}"${key === g ? ' aria-current="page"' : ''}>数検${esc(ALL[key].label)}<span>${esc(ALL[key].level)}</span></a>`).join('');
    document.title = `数検${K.label}｜数学学習サイト`;
    document.getElementById('kkCrumb').textContent = `数検${K.label}`;
    document.getElementById('kkTitle').textContent = `数検${K.label}の合格を目指そう`;
    document.getElementById('kkLead').textContent = K.lead + 'ここで練習問題を解いて，本番の形に慣れておきましょう。';
    document.getElementById('kkExams').innerHTML = `<div class="kk-exams">${K.exams.map(e => `
      <div class="kk-exam">
        <h3>${esc(e.name)}</h3>
        <dl>
          <div><dt>時間</dt><dd>${esc(e.time)}</dd></div>
          <div><dt>問題数</dt><dd>${esc(e.count)}</dd></div>
          <div><dt>合格の目安</dt><dd>${esc(e.pass)}</dd></div>
        </dl>
        ${e.note ? `<p>${esc(e.note)}</p>` : ''}
      </div>`).join('')}</div>`;
    const o = K.official;
    document.getElementById('kkOfficial').innerHTML = `<div class="grid wide"><a class="card" href="${esc(o.url)}" target="_blank" rel="noopener" aria-label="${esc(o.title + '（新しいタブで開きます）')}">
        <span class="tag">公式</span><h3>${esc(o.title)}</h3>${o.description ? `<p>${esc(o.description)}</p>` : ''}</a></div>`;
    document.getElementById('kkIchiji').innerHTML = printListOr(byOrder(K.ichiji || []), '1次の練習問題は準備中です。');
    document.getElementById('kkNiji').innerHTML = printListOr(byOrder(K.niji || []), '2次の練習問題は準備中です。');
  }

  // データの科目名・単元名がカリキュラムに無い場合は console に警告（表示はされない）
  [['slides', D.slides], ['apps', D.apps], ['prints', D.prints], ['videos', D.videos], ['gems', D.gems]].forEach(([name, arr]) => {
    arr.forEach(x => {
      if(x.common) return;
      const s = findSubject(x.subject);
      if(!s || !findUnit(s, x.unit)){
        console.warn(`[site] ${name}: 科目/単元がカリキュラムに見つかりません →`, x.subject, x.unit, x.title);
      }
    });
  });

  window.Site = {
    renderHeroButtons, renderSubjectGrid, renderNews, renderTips,
    renderTopicsTeaser, renderTopicsPage, renderSubjectPage, renderUnitPage, renderFurikaeriPage, renderNyushiPage, renderKenkenPage, updates
  };
})();
