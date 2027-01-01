# list_of_concerns
気になったことの記録用

36歳、一児の親、エンジニア歴15年目の自分が、気になったことを記録しておくサイト。手を付ける前のメモ代わり。素の HTML/CSS で、Cloudflare Pages から公開する。

## 構成

```
site/                     ← 公開するのはこのフォルダだけ
  index.html              一覧（カードの束をめくる／一覧の切り替え、検索、下のタブでタグ絞り込み。?tag=Apple のようにURLでも指定できる）
  css/site.css            全ページ共通（色・文字・ボタン・タグ）
  css/home.css            一覧ページ
  js/home.js              一覧の動き（カードの束、検索、タブ、番号と件数）
  js/rise.js              スクロールで要素が出てくる動き
  img/<テーマ>/            写真。credits.json に出典とライセンス
  posts/<記事スラッグ>/     記事1本 = 1フォルダ（index.html と記事専用の css/js）
```

## 記録

| 日付 | 記事 | タグ |
| --- | --- | --- |
| 2027-01-01 | [PoE給電とスプリッター](site/posts/poe-splitter/index.html) | 電子工作, スマートホーム |
| 2027-01-01 | [DI・DO・DCOM・DGND・Vsの関係](site/posts/di-do-com/index.html) | 電子工作, スマートホーム |
| 2026-12-31 | [Modbusとは何か](site/posts/modbus/index.html) | 電子工作, スマートホーム |
| 2026-11-30 | [FlaskのBlueprintとは何か](site/posts/flask-blueprint/index.html) | プログラミング, 設計 |
| 2026-11-30 | [ミックスインとは何か](site/posts/mixin/index.html) | プログラミング, 設計 |
| 2026-11-26 | [4.2インチ電子ペーパーで日めくりカレンダーを作る](site/posts/epaper-calendar/index.html) | 電子工作, スマートホーム |
| 2026-11-24 | [M5Stack CoreInkで予定と天気を出すと、充電はどれくらいか](site/posts/coreink/index.html) | 電子工作, スマートホーム, 買うか迷い中 |
| 2026-11-24 | [ブレッドボードとは何か](site/posts/breadboard/index.html) | 電子工作, スマートホーム |
| 2026-11-22 | [Orcaのボット機能は何に使えるか](site/posts/orca-bots/index.html) | AI, 開発ツール |
| 2026-11-15 | [楽天のこどもNISAはいつから、いつ引き出せるか](site/posts/kodomo-nisa-rakuten/index.html) | お金, 子育て |
| 2026-11-14 | [DevinのSWE-2は本当に永久無料か](site/posts/devin-swe-2/index.html) | AI, 開発ツール |
| 2026-11-05 | [Nemotron 3.5 Transcribeは家で動くか](site/posts/nemotron-transcribe/index.html) | AI, GPU, 音声認識 |
| 2026-11-03 | [Mac StudioかMacBook Proか](site/posts/mac-studio-vs-macbook-pro/index.html) | Apple, AI, iOS開発, 買うか迷い中 |
| 2026-11-02 | [taste-skillは誰が作ったか](site/posts/taste-skill/index.html) | AI, デザイン, 開発ツール |
| 2026-11-02 | [iOS開発に買うならどのMac](site/posts/ios-dev-mac/index.html) | Apple, iOS開発, 買うか迷い中 |
| 2026-11-02 | [Mac mini（M6）は買いか](site/posts/mac-mini-2026/index.html) | Apple, ガジェット, 買うか迷い中 |

## 記事の足し方

1. `site/posts/<スラッグ>/index.html` を作る（既存記事をコピーして中身を差し替えるのが早い）
2. `site/index.html` の `<ol id="entries">` の先頭に `<li class="entry" data-tags="タグ1,タグ2">…</li>` を1つ足す
   - タグのタブ、カードの番号、件数は `data-tags` と並び順から自動で作られる。タグを増やすのにほかの作業はいらない
   - タグごとの大きな見出しを変えたいときは `site/js/home.js` の `lines` に足す（無ければ「〇〇の、こと。」）
3. 上の「記録」の表に1行足す
4. 写真を使うときは出典とライセンスを `img/<テーマ>/credits.json` とページのフッターに書く

## 書き方

- 冒頭に「この記事でわかること」と先に結論
- 一人称は「自分」、常体。箇条書きと表を中心に、最後に「結論」
- 値段や仕様は調べた日付を書く。推定値は推定と明記する

## 公開（Cloudflare Pages）

GitHub 連携で、`main` に push すると自動で公開される。

初回だけ Cloudflare ダッシュボードで設定する。

1. Workers & Pages → Create → Pages → Connect to Git → `56kuma/list_of_concerns`
2. Framework preset: `None`
3. Build command: 空欄
4. Build output directory: `site`
5. Save and Deploy

「Import a repository」から Worker として作った場合は、ルートの `wrangler.jsonc` が `site/` を静的アセットとして配信する（Deploy command は `npx wrangler deploy` のまま）。URL は Settings → Domains & Routes の `workers.dev` で確認・有効化する。

ローカルで確認するときは `npx serve site` か、`site/index.html` をブラウザで直接開く。

## デザイン

- 視認性が最優先。本文17〜18px、行間1.8
- 比率は白銀比（1 : √2）。余白・文字サイズ・段組み・写真の縦横をこの比で刻む（`site/css/site.css` の `--s1`〜`--s10`）
- 雰囲気は「道具箱」：ラベンダー（#e7e4ec）からミント（#e6eedf）へにじむ地に白いカード、深い緑（#26372f）の角丸ボタンとタブ、差し色は朱（#c2562f）
- 文字：本文と見出しは Space Grotesk ＋ Noto Sans JP、小さなラベルは IBM Plex Mono、大きな見出しは Instrument Serif ＋ しっぽり明朝を薄く
- 一覧は、上に浮いた検索バー、まん中にカードの束（←→・クリック・スワイプでめくる）と詳細パネル、下に浮いたタグのタブ
