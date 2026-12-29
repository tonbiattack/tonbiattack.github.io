# Tonbiattack

公開しているサイト・アプリ・拡張機能へのリンクを 1 ページにまとめた個人サイトです。
サーバーやデータベースを使わず、静的な HTML / CSS / JavaScript として GitHub Pages で配信します。

**[tonbiattack.github.io](https://tonbiattack.github.io/)** · [Issues](https://github.com/tonbiattack/tonbiattack.github.io/issues)

## 収録内容

| セクション              | 内容                                                                                                                                                             |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| サイト                  | Type Rush、UI Rush、Type Duel、Query Rush、Brutal Filter、応用アルゴリズム図鑑、Security Visualizer、Local Memo Diff                                             |
| by Tests                | Go / Python / Java / TypeScript の実行可能ドキュメント教材                                                                                                       |
| アプリ                  | Instant Mic、Pictobi、Muse Auto Approve、Device Warden、ZipSweep、ZipScope、Soundcore Switch、Game Audio Manager、Commit Village、Nightshift（ダウンロード付き） |
| Chrome 拡張機能         | Arrow Button Mapper、GitHub Bulk Cloner、GitHub Repo Sorter、Web State Inspector                                                                                 |
| OSS・開発ツール         | DSH プラグイン、github-fork-issue、multi-drive-copy、agent-config-sync、link-watcher など                                                                        |
| OSSへのコントリビュート | 他リポジトリにマージされた PR（DSH プラグインなど）                                                                                                              |
| 技術スタック            | 言語・フレームワーク・デスクトップ/モバイル・ツール/基盤                                                                                                         |
| 仕事の依頼              | メール・LinkedIn・Findy・GitHub への連絡先                                                                                                                       |
| 書いたもの              | Zenn、Qiita、GitHub のリポジトリ                                                                                                                                 |

掲載するのは公開済みの成果物だけです。リンク先の稼働は公開時点で確認しています。
ただし、自分で見て「これは微妙だ」と判断したものは、公開済みでも載せません。
一覧は網羅ではなく、人に見せたいものだけを選んでいます。
載せないと決めたものと、まだ判断していないものは [`docs/portfolio-scope.md`](docs/portfolio-scope.md) に記録しています。
掲載の追加は本人の指示があったときだけ行い、除外済みのものを一覧へ戻さないでください。

配布物は GitHub Releases の URL を直接指定しています（`client/src/content/ja.ts`、`en.ts`、`zh.ts` の `apps[].downloads`）。
バージョンを上げたら、この URL と `note` のサイズ表記を各言語で更新してください。

Microsoft Store や Google Play で公開しているアプリは、ストアのリンクを `downloads` の先頭に
置き `primary: true` を付けます。GitHub Releases からの配布も併記し、どちらからでも入手できるようにします。

## 英語版・中国語版

日本語版は `/`、英語版は `/en/`、中国語版（簡体字）は `/zh/` にあります。ヘッダーの言語リンクで切り替えられます。
表示文言と掲載内容は `client/src/content/ja.ts`（日本語）、`client/src/content/en.ts`（英語）、
`client/src/content/zh.ts`（中国語）に分けて管理し、`client/src/pages/Home.tsx` は受け取った言語の内容を描画するだけにしています。
内容を追加・修正するときはすべてのファイルを更新してください（同じ `HomeContent` 型で守られています）。

ビルドは `client/index.html`・`client/en/index.html`・`client/zh/index.html` の 3 エントリを
`vite.config.ts` で指定し、それぞれ `/index.html`・`/en/index.html`・`/zh/index.html` を出力します。
`hreflang` の代替リンクは各 HTML に書いています。

英語・中国語の文章は日本語の直訳ではなく、それぞれの読者に伝わる表現にしています。固有名詞（アプリ名・
サービス名）はそのまま英字表記を使い、日本語のアプリ名「応用アルゴリズム図鑑」は英語ページで
`Algo Atlas`、中国語ページで「算法图鉴」と呼んでいます。中国語版の UI 文言は `/zh/` に限定し、
中国語ページから日本語版・英語版への切り替えリンクを置いています。

## 構成

```
client/
  index.html        日本語ページの HTML シェル（メタ情報・favicon）
  en/
    index.html      英語ページの HTML シェル
  zh/
    index.html      中国語（簡体字）ページの HTML シェル
  public/
    mark.png        ヘッダーのロゴ（透過 PNG）
    favicon.png     ファビコン
    404.html        GitHub Pages 用の 404 ページ（日英中併記）
    apps/           アプリ・拡張機能のアイコンとスクリーンショット
  src/
    main.tsx        エントリポイント
    App.tsx         エラーバウンダリと言語の判定
    index.css       スタイル（独自 CSS のみ）
    content/
      types.ts      掲載内容の型
      ja.ts         日本語の掲載内容
      en.ts         英語の掲載内容
      zh.ts         中国語の掲載内容
      index.ts      言語ごとの内容の読み出し
    components/
      DemoVideo.tsx 操作デモの再生
      ErrorBoundary.tsx
    pages/Home.tsx  リンク一覧（唯一のページ）
```

## 開発

Node.js 22 以上と pnpm 10 を使います。

```sh
git clone https://github.com/tonbiattack/tonbiattack.github.io.git
cd tonbiattack.github.io
pnpm install
pnpm dev          # http://localhost:3000
```

| コマンド       | 内容                               |
| -------------- | ---------------------------------- |
| `pnpm dev`     | 開発サーバー                       |
| `pnpm build`   | 本番ビルド（`dist/public` に出力） |
| `pnpm preview` | ビルド結果をローカルで確認         |
| `pnpm check`   | TypeScript の型検査                |
| `pnpm test`    | ユニットテスト（Vitest）           |
| `pnpm format`  | Prettier で整形                    |
| `pnpm demos`   | 操作デモを撮影して変換             |

主な技術は React 19、TypeScript、Vite です。ルーターやUIライブラリは使わず、1 ページ分の
CSS だけで組んでいます。`main` へのプッシュと Pull Request では CI（`.github/workflows/ci.yml`）
が型検査・テスト・フォーマット検査・ビルドを実行します。

## リンクの追加・修正

掲載内容は `client/src/content/ja.ts`、`en.ts`、`zh.ts` の配列で管理しています。サイトを追加するときは
`sites`、アプリは `apps`、Chrome 拡張機能は `extensions`、OSS は `oss`、コントリビュートは
`contributions` に 1 件追加してください。`byTests` と `writing` も同じファイルに直接書いています。
すべての言語を更新します。

追加してよいかの判断は [`docs/portfolio-scope.md`](docs/portfolio-scope.md) を見てください。
「載せないと決めたもの」が載っているので、そこにあるものを再度追加しないでください。

掲載している Web アプリは、そのアプリ自身からポータルへ戻れる導線リンク
（「他のアプリを見る」）を持つ決まりです。追加・変更のルールと対象リポジトリの一覧は
[`AGENTS.md`](AGENTS.md) にまとめています。

「サイト」欄は、実際に入口として使われている順に見せるため、Cloudflare Web Analytics の
訪問数で並べています。集計の条件と並べ替えの手順は [`docs/site-order.md`](docs/site-order.md)
を見てください。

```ts
// SITES / EXTENSIONS / OSS の要素
{
  name: "表示名",
  href: "https://example.com/",
  meta: "補足（ドメインや公開先）",
  description: "何ができるものかを 1〜2 文で。",
  demo: {
    // 省略可。docs の「操作デモ動画」を見て追加する
    src: "/demos/name.mp4",
    poster: "/demos/name.jpg",
    width: 960,
    height: 600,
    label: "何をしているところか（説明文）",
  },
}

// APPS の要素（アイコンとスクリーンショットは client/public/apps/ に置く）
{
  name: "表示名",
  href: "https://github.com/...",
  icon: "/apps/name-icon.png", // 省略可
  platform: "Android",
  description: "何ができるものかを 1〜2 文で。",
  screenshots: [{ src: "/apps/name.jpg", alt: "画面の説明" }], // 空配列なら非表示
  downloads: [
    { label: "Microsoft Store で入手", href: "...", note: "自動更新", primary: true },
    { label: "APK をダウンロード", href: "...", note: "v1.0.0・4MB" },
  ],
}
```

## 操作デモ動画

掲載しているサイトには、10〜16 秒の操作デモをカードに添えられます。動画はビルド済みの
公開ページを実際のブラウザで操作して撮り、MP4 に変換して `client/public/demos/` に置きます。

- PC ではマウスを重ねると無音で再生し、離すと止まります。モバイルでは再生ボタンで再生します。
- 画面外にスクロールすると止まり、`prefers-reduced-motion` が有効な環境では自動再生しません。
- ボタンはキーボードで操作でき、再生・一時停止と読み上げが一致します。
- 動画の無いサイトは今までどおりスクリーンショットだけを表示します。

### 撮って追加する

`scripts/demo-scenarios.mjs` に、そのアプリを操作する手順を 1 件足します。画面の文言や
ID で要素を選び、結果の画面で少し止めてから終わるようにします。

```sh
pnpm demos:capture   # .demos-raw/<slug>.webm に録画
pnpm demos:encode    # client/public/demos/<slug>.mp4 と <slug>.jpg を作る
pnpm demos           # 上をまとめて実行
```

FFmpeg と ffprobe が PATH に必要です。ブラウザは Playwright の Chromium を
`%LOCALAPPDATA%\ms-playwright` から探し、見つからなければ `DEMO_CHROME` で実行ファイルを
指定します。撮影は 1280×880 で行い、変換時に 960×600 に切り出します。

`Home.tsx` の要素に `demo` を足すとカードに表示されます。1 本 1〜3MB を目安にし、超える
場合はシナリオを短くするか `scripts/encode-demos.mjs` の `crf` を上げてください。

### 自動で撮れないアプリ

デスクトップアプリのドキュメントページなど、ブラウザ操作で再現できないものは手動で録画し、
16 秒以内に切って `client/public/demos/<slug>.mp4` に置きます。ポスター画像 `<slug>.jpg`
（960×600）も用意し、`Home.tsx` に同じ `demo` を書きます。`.demos-raw/` はコミットしません。

## 連絡先

仕事の依頼用の連絡先は `client/src/content/ja.ts`、`en.ts`、`zh.ts` の `contact` に書いています。
メールアドレスを変えるときは、同じファイル内のフッターの `mailto:` も合わせて更新してください。

`downloads` のうち `primary: true` を付けた 1 件だけが塗りつぶしのボタンになります。
入手経路が複数あるときは、いちばん勧めたいものを先頭に置いて `primary` を付けます。

外部リンクはすべて新しいタブで開き、`rel="noreferrer"` を付けています。
画像は長辺 320〜420px の JPEG / PNG に縮小し、`loading="lazy"` を付けています。

## 公開

`main` ブランチへのプッシュで、GitHub Actions（`.github/workflows/deploy.yml`）が
`pnpm build` の出力を GitHub Pages にデプロイします。手動実行は Actions の
「Deploy GitHub Pages」→ Run workflow から行います。

画像を `/mark.png` のようなルート絶対パスで参照しているため、ユーザーページ
（`tonbiattack.github.io`）でのルート配信を前提にしています。プロジェクトページなど
サブパスで配信する場合は `vite.config.ts` に `base` を追加し、`client/index.html`・
`client/en/index.html`・`client/zh/index.html` と内容ファイルのパスを合わせて変更してください。

## ライセンス

[MIT](LICENSE)
