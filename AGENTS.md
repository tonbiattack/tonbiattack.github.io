# AGENTS.md

このリポジトリは、自分が公開しているもの（サイト・アプリ・拡張・OSS）を 1 ページにまとめた
総合ポータル `https://tonbiattack.github.io/` です。掲載内容は `client/src/pages/Home.tsx` の
配列で管理しています。追加してよいかの判断は [`docs/portfolio-scope.md`](docs/portfolio-scope.md)
にあります。

## 公開 Web アプリの共通導線（規約）

**ポータルで掲載している Web アプリは、そのアプリ自身からポータルへ戻れるリンクを必ず 1 つ持つ。**
訪問者がアプリを使ったあと、他のアプリへ移れるようにするための規約です。

- リンク先は `https://tonbiattack.github.io/`（末尾スラッシュあり）。
- `target="_blank"` と `rel="noopener noreferrer"` を付ける。
- 文言は「他のアプリを見る」。アクセシブル名を明示する
  （`aria-label="他のアプリを見る（新しいタブで開きます）"` など）。装飾の矢印は
  `aria-hidden="true"` にする。
- 置き場所の既定はフッター。ゲームや全画面 UI でフッターが無い場合は、メニュー・About・
  スタート画面など常に到達できる場所に置く。
- モバイル幅と PC 幅の両方で、折り返しや横スクロールを起こさない。
- キーボードフォーカスが見えること。既存の機能・レイアウト・テストを壊さない。
- 追加したら、そのアプリのリポジトリで PR を作る（ポータル側の PR とは別）。

### 対象のリポジトリ

| アプリ               | 公開 URL                                           | リポジトリ                      |
| -------------------- | -------------------------------------------------- | ------------------------------- |
| Type Rush            | https://tonbiattack.github.io/type-rush/           | tonbiattack/type-rush           |
| UI Rush              | https://tonbiattack.github.io/ui-rush/             | tonbiattack/ui-rush             |
| Type Duel            | https://tonbiattack.github.io/type-duel/           | tonbiattack/type-duel           |
| Query Rush           | https://tonbiattack.github.io/query-rush/          | tonbiattack/query-rush          |
| Brutal Filter        | https://tonbiattack.github.io/brutal-filter/       | tonbiattack/brutal-filter       |
| 応用アルゴリズム図鑑 | https://tonbiattack.github.io/algo-patterns/       | tonbiattack/algo-patterns       |
| Security Visualizer  | https://tonbiattack.github.io/security-visualizer/ | tonbiattack/security-visualizer |
| Local Memo Diff      | https://tonbiattack.github.io/local-memo-diff/     | tonbiattack/local-memo-diff     |
| Review Rush          | https://tonbiattack.github.io/review-rush/         | tonbiattack/review-rush         |
| Go by Tests          | https://tonbiattack.github.io/go-by-tests/         | tonbiattack/go-by-tests         |
| Python by Tests      | https://tonbiattack.github.io/python-by-tests/     | tonbiattack/python-by-tests     |
| Java by Tests        | https://tonbiattack.github.io/java-by-tests/       | tonbiattack/java-by-tests       |
| TypeScript by Tests  | https://tonbiattack.github.io/typescript-by-tests/ | tonbiattack/typescript-by-tests |
| Rust Duel            | https://tonbiattack.github.io/rust-duel/           | tonbiattack/rust-duel           |

この表は「ポータルのサイト欄に掲載しているもの」だけです。デスクトップアプリの
ドキュメントページなど、掲載していない公開物は対象外です。

### 新しい Web アプリを掲載するとき

1. `client/src/pages/Home.tsx` の `SITES` に 1 件追加する（判断は `docs/portfolio-scope.md`）。
2. 追加したサイトのリポジトリで、上の規約どおりに導線リンクを入れて PR を出す。
3. この表に 1 行追加する。
