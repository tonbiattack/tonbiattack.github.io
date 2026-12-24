/**
 * Index of published services. One column, hairline rules.
 *
 * The page exists to show what was built, so nearly every entry opens with a
 * real capture of its interface. Sites lead with the screen; apps pair a wide
 * desktop shot with the phone shots beside it; tools without a window keep the
 * name and a one-line note, because a placeholder frame would claim more than
 * exists.
 */

import { DemoVideo, type Demo } from "@/components/DemoVideo";

type Shot = { src: string; alt: string; cap?: string };

type Entry = {
  name: string;
  href: string;
  meta: string;
  description: string;
  icon?: string;
  shots?: Shot[];
  downloads?: Download[];
  demo?: Demo;
};

const BY_TESTS: { label: string; href: string; shot: Shot }[] = [
  {
    label: "Go",
    href: "https://tonbiattack.github.io/go-by-tests/",
    shot: {
      src: "/apps/go-by-tests.jpg",
      alt: "左に教材の目次、右に「Goの挙動を、テストで観測する。」の見出しが並ぶGo by Testsのトップ",
    },
  },
  {
    label: "Python",
    href: "https://tonbiattack.github.io/python-by-tests/",
    shot: {
      src: "/apps/python-by-tests.jpg",
      alt: "左に観測項目の一覧、右に「Pythonの挙動を、テストで観測する。」の見出しが並ぶPython by Testsのトップ",
    },
  },
  {
    label: "Java",
    href: "https://tonbiattack.github.io/java-by-tests/",
    shot: {
      src: "/apps/java-by-tests.jpg",
      alt: "左に観測項目の一覧、右に「Javaの挙動を、テストで観測する。」の見出しが並ぶJava by Testsのトップ",
    },
  },
  {
    label: "TypeScript",
    href: "https://tonbiattack.github.io/typescript-by-tests/",
    shot: {
      src: "/apps/typescript-by-tests.jpg",
      alt: "左に観測項目の一覧、右に「TypeScriptの挙動を、テストで観測する。」の見出しが並ぶTypeScript by Testsのトップ",
    },
  },
];

// 並び順は Cloudflare Web Analytics の「Visits → Paths」（直近7日）による。
// 集計の条件と並べ替えの手順は docs/site-order.md を見る。
const SITES: Entry[] = [
  {
    name: "応用アルゴリズム図鑑",
    href: "https://tonbiattack.github.io/algo-patterns/",
    meta: "tonbiattack.github.io/algo-patterns",
    description:
      "アルゴリズムの解法パターンを、入力→比較→更新→出力の流れで一手ずつ追える学習サイトです。実行トレースがコードの行と同期して再生され、ログイン不要でブラウザ内だけで動きます。",
    shots: [
      {
        src: "/apps/algo-patterns-home.jpg",
        alt: "解法図のトレースと、収録数が並ぶ応用アルゴリズム図鑑のトップ",
        cap: "トップ",
      },
      {
        src: "/apps/algo-patterns-lesson.jpg",
        alt: "ダイクストラ法の更新の様子を一手ずつ図で示す教材ページ",
        cap: "教材",
      },
      {
        src: "/apps/algo-patterns-quiz.jpg",
        alt: "解法の選択を問うクイズの画面",
        cap: "クイズ",
      },
    ],
  },
  {
    name: "Security Visualizer",
    href: "https://tonbiattack.github.io/security-visualizer/",
    meta: "tonbiattack.github.io/security-visualizer",
    description:
      "Webセキュリティの仕組みを、図解と模擬操作で確かめる教材サイトです。対策前と対策後を同じ条件で切り替えられ、21本の教材と23件のCWE付き逆引きを収録しています。",
    demo: {
      src: "/demos/security-visualizer.mp4",
      poster: "/demos/security-visualizer.jpg",
      width: 960,
      height: 600,
      label: "XSS の入力を試して出力の変化を見るまで",
    },
    shots: [
      {
        src: "/apps/security-visualizer-home.jpg",
        alt: "教材の検索とカテゴリが並ぶSecurity Visualizerのトップ",
        cap: "トップ",
      },
      {
        src: "/apps/security-visualizer-lesson.jpg",
        alt: "攻撃と対策を図で並べた教材ページ",
        cap: "教材",
      },
      {
        src: "/apps/security-visualizer-defense.jpg",
        alt: "防御の設定を切り替える模擬操作の画面",
        cap: "対策の切り替え",
      },
      {
        src: "/apps/security-visualizer-findings.jpg",
        alt: "CWEから逆引きで教材を探す一覧",
        cap: "逆引き",
      },
    ],
  },
  {
    name: "Brutal Filter",
    href: "https://tonbiattack.github.io/brutal-filter/",
    meta: "tonbiattack.github.io/brutal-filter",
    description:
      "希望条件に当てはまる人が日本に何人いるかを、公的統計から推計するWebアプリです。条件を動かしながら規模感を確かめられます。",
    shots: [
      {
        src: "/apps/brutal-filter-desktop.jpg",
        alt: "条件の指定と、該当する人数の推計が左右に並ぶBrutal Filterの画面",
        cap: "PC",
      },
      {
        src: "/apps/brutal-filter-mobile.jpg",
        alt: "スマートフォン幅で条件と推計を縦に並べたBrutal Filterの画面",
        cap: "スマートフォン",
      },
    ],
  },
  {
    name: "Type Rush",
    href: "https://tonbiattack.github.io/type-rush/",
    meta: "tonbiattack.github.io/type-rush",
    description:
      "ひらがなの短文を5問入力し、クリアまでの時間を計るタイピングゲームです。記録はブラウザに保存されます。",
    demo: {
      src: "/demos/type-rush.mp4",
      poster: "/demos/type-rush.jpg",
      width: 960,
      height: 600,
      label: "お題を入力して判定するまで",
    },
    shots: [
      {
        src: "/apps/type-rush.jpg",
        alt: "文章の長さを選ぶボタンと、称号の目安が並ぶType Rushの開始画面",
      },
    ],
  },
  {
    name: "UI Rush",
    href: "https://tonbiattack.github.io/ui-rush/",
    meta: "tonbiattack.github.io/ui-rush",
    description:
      "操作できるデモを見て、UIコンポーネントの名前を4択で答えるクイズです。用語50語とキーボード操作10問を収録しています。",
    demo: {
      src: "/demos/ui-rush.mp4",
      poster: "/demos/ui-rush.jpg",
      width: 960,
      height: 600,
      label: "デモを見て4択に答えるまで",
    },
    shots: [
      {
        src: "/apps/ui-rush-home.jpg",
        alt: "出題範囲ごとのクイズを選ぶUI Rushのトップ",
        cap: "トップ",
      },
      {
        src: "/apps/ui-rush-quiz-question.jpg",
        alt: "操作できるデモと4択の回答ボタンが並ぶ出題画面",
        cap: "出題",
      },
      {
        src: "/apps/ui-rush-quiz-answer.jpg",
        alt: "正誤と用語の解説が表示された回答後の画面",
        cap: "解説",
      },
    ],
  },
  {
    name: "Type Duel",
    href: "https://tonbiattack.github.io/type-duel/",
    meta: "tonbiattack.github.io/type-duel",
    description:
      "TypeScriptの型を読んで、代入できるか一瞬で見抜く短時間パズルゲームです。Duel・Infer・Detectiveの3モード、全147問をコンパイラで検証しています。",
    shots: [
      {
        src: "/apps/type-duel.jpg",
        alt: "3つのモードと難易度が並ぶType Duelのトップ",
        cap: "トップ",
      },
      {
        src: "/apps/type-duel-infer.jpg",
        alt: "型推論の結果を4択で答えるInferモードの問題",
        cap: "Infer",
      },
      {
        src: "/apps/type-duel-detective.jpg",
        alt: "型エラーの原因を選ぶDetectiveモードの問題",
        cap: "Detective",
      },
      {
        src: "/apps/type-duel-advanced.jpg",
        alt: "1問の制限時間と選択肢が並ぶAdvanced（複合問題）の画面",
        cap: "Advanced",
      },
    ],
  },
  {
    name: "Query Rush",
    href: "https://tonbiattack.github.io/query-rush/",
    meta: "tonbiattack.github.io/query-rush",
    description:
      "絞り込み前後のテーブルを見て、どのWHEREでそうなったかを4択で当てるSQL認識ゲームです。1問5秒、60秒のタイムアタックで遊べます。",
    demo: {
      src: "/demos/query-rush.mp4",
      poster: "/demos/query-rush.jpg",
      width: 960,
      height: 600,
      label: "絞り込み前後の表から WHERE を選ぶまで",
    },
    shots: [
      {
        src: "/apps/query-rush.jpg",
        alt: "出題カテゴリと1問あたりの制限時間を選ぶQuery Rushの開始画面",
      },
    ],
  },
  {
    name: "Local Memo Diff",
    href: "https://tonbiattack.github.io/local-memo-diff/",
    meta: "tonbiattack.github.io/local-memo-diff",
    description:
      "ブラウザだけで動く、localStorage保存のメモと行単位Diffツールです。入力内容は外部に送信されません。",
    shots: [
      {
        src: "/apps/local-memo-diff.jpg",
        alt: "メモ一覧・本文・差分の3列が並ぶLocal Memo Diffの画面",
      },
    ],
  },
  {
    name: "Review Rush",
    href: "https://tonbiattack.github.io/review-rush/",
    meta: "tonbiattack.github.io/review-rush",
    description:
      "GitHub風の差分を読んで、欠陥・リスク・改善点を指摘するコードレビュー練習サイトです。練習モードと模擬試験があり、重大度・誤指摘・見落としを考慮して採点されます。",
    shots: [
      {
        src: "/apps/review-rush-home.jpg",
        alt: "言語・難易度・分類で問題を絞り込めるReview Rushの問題一覧画面",
        cap: "問題一覧",
      },
      {
        src: "/apps/review-rush-question.jpg",
        alt: "差分と背景・要件が並ぶReview Rushの練習問題画面",
        cap: "練習問題",
      },
    ],
  },
  {
    name: "Rust Duel",
    href: "https://tonbiattack.github.io/rust-duel/",
    meta: "tonbiattack.github.io/rust-duel",
    description:
      "Rustのコンパイル挙動を短時間で予測する学習クイズです。短いコードがコンパイルできるか、失敗するならどのエラーかを当て、実際のrustcの診断と解説を日英で確認できます。",
    shots: [
      {
        src: "/apps/rust-duel-home.jpg",
        alt: "出題条件と進捗、表示と音の設定が並ぶRust Duelのタイトル画面",
        cap: "タイトル",
      },
      {
        src: "/apps/rust-duel-explanation.jpg",
        alt: "コードの質問に答えたあと、正解・解説・rustcの診断が表示された画面",
        cap: "解答と解説",
      },
    ],
  },
];

type Download = {
  label: string;
  href: string;
  note: string;
  /** 主要な入手経路。塗りつぶしのボタンで表示する。 */
  primary?: boolean;
};

type App = {
  name: string;
  href: string;
  icon: string;
  platform: string;
  description: string;
  /** 横長のPC画面。スマートフォンの画像と左右に組む。 */
  wide?: Shot;
  /** 縦長の画面。幅を揃えて横に並べる。 */
  tall?: Shot[];
  downloads: Download[];
};

const APPS: App[] = [
  {
    name: "Instant Mic",
    href: "https://github.com/tonbiattack/instant-mic",
    icon: "/apps/instant-mic-icon.png",
    platform: "Android・Windows",
    description:
      "Androidスマホを、同じLANにつないだWindows PCの音声入力キーボードにするアプリです。音声とテキストは外部に送信しません。",
    tall: [
      {
        src: "/apps/instant-mic.jpg",
        alt: "大きなマイクボタンと操作説明が並ぶInstant Micの画面",
      },
    ],
    downloads: [
      {
        label: "APK をダウンロード",
        href: "https://github.com/tonbiattack/instant-mic/releases/download/v0.5.0/instant-mic-android.apk",
        note: "v0.5.0・22MB",
        primary: true,
      },
      {
        label: "Windows 版",
        href: "https://github.com/tonbiattack/instant-mic/releases/download/v0.5.0/instant-mic-windows-amd64.zip",
        note: "v0.5.0・3.4MB",
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/instant-mic/releases",
        note: "checksum もこちら",
      },
    ],
  },
  {
    name: "Pictobi",
    href: "https://github.com/tonbiattack/fastest-picture-viewer",
    icon: "/apps/pictobi-icon.png",
    platform: "Android・Google Play",
    description:
      "大量の画像をフォルダ単位で素早く閲覧するAndroid向けの画像ビューアです。起動・復帰・戻る操作で待たせないことを優先しています。",
    tall: [
      {
        src: "/apps/pictobi-folders.jpg",
        alt: "PictobiDemoフォルダと12枚の画像が表示されたフォルダ一覧",
        cap: "フォルダ",
      },
      {
        src: "/apps/pictobi-grid.jpg",
        alt: "001から012までの色違いタイルが並ぶグリッド表示",
        cap: "グリッド",
      },
      {
        src: "/apps/pictobi-viewer.jpg",
        alt: "1枚の画像を全画面で表示するビューア画面",
        cap: "ビューア",
      },
      {
        src: "/apps/pictobi-tags.jpg",
        alt: "フォルダに付けたタグで絞り込む画面",
        cap: "タグ",
      },
    ],
    downloads: [
      {
        label: "Google Play で入手",
        href: "https://play.google.com/store/apps/details?id=com.tonbiattack.fastestpictureviewer",
        note: "自動更新",
        primary: true,
      },
      {
        label: "APK をダウンロード",
        href: "https://github.com/tonbiattack/fastest-picture-viewer/releases/download/v0.7.0/Pictobi-0.7.0.apk",
        note: "v0.7.0・4.5MB",
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/fastest-picture-viewer/releases",
        note: "過去のバージョン",
      },
    ],
  },
  {
    name: "Muse Auto Approve",
    href: "https://github.com/tonbiattack/muse-auto-approve-android",
    icon: "/apps/muse-auto-approve-icon.png",
    platform: "Android",
    description:
      "Muse（muse.ai）の承認カードを、許可した低リスクの操作だけ自動で承認する非公式Androidクライアントです。信頼していない相手は自動で押さず、まとめて確認できます。",
    wide: {
      src: "/apps/muse-auto-approve-monitoring.jpg",
      alt: "自動承認の稼働状態と、画面消灯中は監視が止まっていたことを知らせる通知",
    },
    tall: [
      {
        src: "/apps/muse-auto-approve-android.jpg",
        alt: "notion.soへのアクセスを許可するか尋ねる承認カードと、今回だけ・常に許可のボタン",
        cap: "承認",
      },
      {
        src: "/apps/muse-auto-approve-pending.jpg",
        alt: "溜まった承認カードをまとめて確認する画面",
        cap: "保留",
      },
      {
        src: "/apps/muse-auto-approve-settings.jpg",
        alt: "自動承認の対象と除外を決める設定画面",
        cap: "設定",
      },
      {
        src: "/apps/muse-auto-approve-history.jpg",
        alt: "自動承認した操作の履歴",
        cap: "履歴",
      },
    ],
    downloads: [
      {
        label: "APK をダウンロード",
        href: "https://github.com/tonbiattack/muse-auto-approve-android/releases/download/v0.1.6/muse-auto-approve-v0.1.6.apk",
        note: "v0.1.6・1.5MB",
        primary: true,
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/muse-auto-approve-android/releases",
        note: "過去のバージョン",
      },
    ],
  },
  {
    name: "Device Warden",
    href: "https://github.com/tonbiattack/device-warden",
    icon: "/apps/device-warden-icon.png",
    platform: "Windows・Microsoft Store",
    description:
      "Android端末を人間と複数のAIエージェントで取り合わないよう調整する、タスクトレイ常駐のリース管理ツールです。誰がどの端末を確保しているかを一覧で判断できます。",
    wide: {
      src: "/apps/device-warden.jpg",
      alt: "端末・ADB接続状態・利用可否・確保者が並ぶDevice Wardenの一覧画面",
    },
    tall: [],
    downloads: [
      {
        label: "Microsoft Store で入手",
        href: "https://apps.microsoft.com/detail/9P1HSTHZX5KH",
        note: "自動更新",
        primary: true,
      },
      {
        label: "EXE をダウンロード",
        href: "https://github.com/tonbiattack/device-warden/releases/download/v0.2.0/DeviceWarden.exe",
        note: "v0.2.0・22MB",
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/device-warden/releases",
        note: "SHA256SUMS もこちら",
      },
    ],
  },
  {
    name: "ZipSweep",
    href: "https://github.com/tonbiattack/archive-extract-cleaner",
    icon: "/apps/zipsweep-icon.png",
    platform: "Windows・Microsoft Store",
    description:
      "ZIP・7z・RARと解凍済みフォルダをSHA-256まで照合し、内容が完全一致したフォルダだけをごみ箱への移動候補にするデスクトップアプリです。迷う要素があれば両方を残します。",
    wide: {
      src: "/apps/zipsweep.jpg",
      alt: "判定・名前・アーカイブ・解凍済みフォルダ・サイズが並ぶZipSweepのスキャン結果",
    },
    tall: [],
    downloads: [
      {
        label: "Microsoft Store で入手",
        href: "https://apps.microsoft.com/detail/9P1CF06QFZG6",
        note: "自動更新",
        primary: true,
      },
      {
        label: "EXE をダウンロード",
        href: "https://github.com/tonbiattack/archive-extract-cleaner/releases/download/v0.1.0/archive-extract-cleaner.exe",
        note: "v0.1.0・12MB",
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/archive-extract-cleaner/releases",
        note: "過去のバージョン",
      },
    ],
  },
  {
    name: "ZipScope",
    href: "https://github.com/tonbiattack/zip-scope",
    icon: "/apps/zip-scope-icon.png",
    platform: "Windows・Microsoft Store",
    description:
      "ZIP・CBZを解凍せずに、展開済みフォルダと同じ感覚で画像を閲覧するビューアです。中央ディレクトリだけを読み、必要な画像だけをストリーム展開します。",
    wide: {
      src: "/apps/zip-scope.jpg",
      alt: "ZIP内の画像を1枚表示し、上部にページ送りと倍率が並ぶZipScopeのビューア画面",
    },
    tall: [],
    downloads: [
      {
        label: "Microsoft Store で入手",
        href: "https://apps.microsoft.com/detail/9PKL9QQXB65R",
        note: "自動更新",
        primary: true,
      },
      {
        label: "ZIP をダウンロード",
        href: "https://github.com/tonbiattack/zip-scope/releases/download/v0.2.0/ZipScope-0.2.0-windows-amd64.zip",
        note: "v0.2.0・8.9MB",
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/zip-scope/releases",
        note: "過去のバージョン",
      },
    ],
  },
  {
    name: "Soundcore Switch",
    href: "https://github.com/tonbiattack/soundcore-switch",
    icon: "/apps/soundcore-switch-icon.png",
    platform: "Android・Windows",
    description:
      "Soundcoreイヤホンのマルチポイント接続先を、純正アプリを開かずに確認・切り替えるアプリです。機種固有のRFCOMMプロトコルを実機で解読して実装しています。",
    downloads: [
      {
        label: "APK をダウンロード",
        href: "https://github.com/tonbiattack/soundcore-switch/releases/download/v0.1.2/app-debug.apk",
        note: "v0.1.2・12MB",
        primary: true,
      },
      {
        label: "Windows 版",
        href: "https://github.com/tonbiattack/soundcore-switch/releases/download/v0.1.2/SoundcoreSwitch-1.0.0.msi",
        note: "v0.1.2・60MB",
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/soundcore-switch/releases",
        note: "過去のバージョン",
      },
    ],
  },
  {
    name: "Game Audio Manager",
    href: "https://github.com/tonbiattack/game-audio-manager",
    icon: "/apps/game-audio-manager-icon.png",
    platform: "Windows・Microsoft Store",
    description:
      "アプリ・ゲームごとに音声の出力先とミュートを切り替える常駐アプリです。登録したアプリはトレイ常駐のまま出力先を自動で維持し、設定はWindowsの音声ポリシーAPIを使って追加ツールなしで行います。",
    wide: {
      src: "/apps/game-audio-manager-list.jpg",
      alt: "登録アプリ・出力先・ミュートの状態が並ぶGame Audio Managerの一覧",
    },
    tall: [],
    downloads: [
      {
        label: "Microsoft Store で入手",
        href: "https://apps.microsoft.com/detail/9msz7691jxvm",
        note: "自動更新",
        primary: true,
      },
      {
        label: "ZIP をダウンロード",
        href: "https://github.com/tonbiattack/game-audio-manager/releases/download/v2.0.0/game-audio-manager-2.0.0-win-x64.zip",
        note: "v2.0.0・73MB",
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/game-audio-manager/releases",
        note: "過去のバージョン",
      },
    ],
  },
  {
    name: "Commit Village",
    href: "https://github.com/tonbiattack/commit-village",
    icon: "/apps/commit-village-icon.png",
    platform: "Windows",
    description:
      "GitHubのコミットやPR、Issue、リリースがゴールドになり、デスクトップ下端の村に家や風車、噴水が増えていく常駐アプリです。細いストリップなので、作業の邪魔になりません。",
    wide: {
      src: "/apps/commit-village.jpg",
      alt: "ピクセルアートの村が並ぶCommit Villageのストリップ",
    },
    tall: [],
    downloads: [
      {
        label: "インストーラーをダウンロード",
        href: "https://github.com/tonbiattack/commit-village/releases/download/v0.1.0/Commit.Village_0.1.0_x64-setup.exe",
        note: "v0.1.0・1.8MB",
        primary: true,
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/commit-village/releases",
        note: "過去のバージョン",
      },
    ],
  },
];

type Extension = {
  name: string;
  href: string;
  icon: string;
  meta: string;
  description: string;
  shots: Shot[];
};

const EXTENSIONS: Extension[] = [
  {
    name: "Arrow Button Mapper",
    href: "https://chromewebstore.google.com/detail/ejnlggdofblmjagoeijifpjggmgjcibj",
    icon: "/apps/arrow-button-mapper-icon.png",
    meta: "Chrome ウェブストア",
    description:
      "Webページのリンクやボタンを、キーボードの左右キーで辿れるようにするChrome拡張機能です。サイトごとに操作対象を登録できます。",
    shots: [
      {
        src: "/apps/arrow-button-mapper.jpg",
        alt: "有効化のチェックと、操作を記録するボタンが並ぶ拡張機能のポップアップ",
        cap: "ポップアップ",
      },
      {
        src: "/apps/arrow-button-mapper-1.jpg",
        alt: "左右キーでリンクを移動している様子",
        cap: "ページ上",
      },
    ],
  },
  {
    name: "GitHub Bulk Cloner",
    href: "https://chromewebstore.google.com/detail/gnahjocpcgihifhdgoabhednldpcdpgg",
    icon: "/apps/github-bulk-cloner-icon.png",
    meta: "Chrome ウェブストア",
    description:
      "GitHubのリポジトリ一覧で欲しいものにチェックを付けると、その場でWindowsの指定フォルダへgit cloneする拡張機能です。Go製のネイティブホストで動作します。",
    shots: [
      {
        src: "/apps/github-bulk-cloner.jpg",
        alt: "リポジトリ一覧にチェックボックスとcloneボタンが並ぶ画面",
        cap: "一覧",
      },
      {
        src: "/apps/github-bulk-cloner-list.jpg",
        alt: "cloneしたいリポジトリをまとめて選択している画面",
        cap: "選択",
      },
      {
        src: "/apps/github-bulk-cloner-done.jpg",
        alt: "cloneが完了した結果の一覧",
        cap: "完了",
      },
    ],
  },
  {
    name: "GitHub Repo Sorter",
    href: "https://chromewebstore.google.com/detail/kdfckoloaojcpjpabbcjlbiekiafdmom",
    icon: "/apps/github-repo-sorter-icon.png",
    meta: "Chrome ウェブストア",
    description:
      "GitHubのプロフィール画面で、リポジトリ一覧を「最近の活動」順に並べ替える拡張機能です。作成・フォーク・プッシュを同じ活動として扱います。",
    shots: [
      {
        src: "/apps/github-repo-sorter-after.jpg",
        alt: "最近の活動順に並べ替えたGitHubのプロフィール画面",
      },
    ],
  },
  {
    name: "Web State Inspector",
    href: "https://github.com/tonbiattack/web-state-inspector",
    icon: "/apps/web-state-inspector-icon.png",
    meta: "Chrome DevTools 拡張",
    description:
      "操作・状態変更・通信・例外をTimelineにまとめ、AIに渡せる形で書き出すChrome DevTools拡張です。収集した内容は外部に送信しません。",
    shots: [
      {
        src: "/apps/web-state-inspector-1.jpg",
        alt: "操作・状態変更・通信が時系列に並ぶTimeline",
        cap: "Timeline",
      },
      {
        src: "/apps/web-state-inspector-2.jpg",
        alt: "記録したイベントの詳細",
        cap: "イベント",
      },
    ],
  },
];

const OSS: Entry[] = [
  {
    name: "dsh-whisper-voice",
    href: "https://github.com/tonbiattack/dsh-whisper-voice",
    meta: "DeepSeek Harness プラグイン・MIT",
    description:
      "DeepSeek Harnessの標準マイクUIをそのまま使い、音声認識をローカルのWhisper large-v3-turboに置き換えるプラグインです。日本語と英語が混在する技術用語の認識を改善するためのプロンプトを備え、外部音声認識APIやAPIキーを必要としません。PC上の認識はローカル処理で、リモートWeb UIから使うときは録音がDSHホストへ送られます。",
  },
  {
    name: "dsh-workspace-project-labels",
    href: "https://github.com/tonbiattack/dsh-workspace-project-labels",
    meta: "DeepSeek Harness プラグイン・MIT",
    description:
      "DeepSeek HarnessのWeb GUIで、セッションごとのプロジェクト名を色付きのチップで表示するプラグインです。サイドバーを1本の一覧にしていても、どの作業がどのプロジェクトのものか分かります。",
    shots: [
      {
        src: "/apps/dsh-labels-sidebar.jpg",
        alt: "セッション一覧の各行にプロジェクト名のチップが並ぶサイドバー",
        cap: "セッション一覧",
      },
      {
        src: "/apps/dsh-labels-search.jpg",
        alt: "ワークスペース名でセッションを絞り込んだ検索結果",
        cap: "絞り込み",
      },
    ],
  },
  {
    name: "github-fork-issue",
    href: "https://github.com/tonbiattack/github-fork-issue",
    meta: "Chrome 拡張・MIT",
    description:
      "GitHubのリポジトリを全ブランチごとフォークし、Issuesを有効化して、保存したフォルダへ1クリックでcloneするChrome拡張です。ネイティブメッセージングでgitを呼び出します。",
    shots: [
      {
        src: "/apps/github-fork-issue-1.jpg",
        alt: "ポップアップからフォークとcloneを実行する画面",
        cap: "実行",
      },
      {
        src: "/apps/github-fork-issue-2.jpg",
        alt: "cloneしたリポジトリの結果一覧",
        cap: "結果",
      },
      {
        src: "/apps/github-fork-issue-3.jpg",
        alt: "Issuesを有効化したリポジトリの設定画面",
        cap: "設定",
      },
    ],
  },
  {
    name: "multi-drive-copy",
    href: "https://github.com/tonbiattack/multi-drive-copy",
    icon: "/apps/driveflow-icon.png",
    meta: "Rust・Windows・Microsoft Store",
    description:
      "選んだファイルを複数ドライブの同じ相対パスへ一括コピーし、SHA-256が全ドライブで一致したコピー元だけをごみ箱へ移せるWindowsツールです。",
    shots: [
      {
        src: "/apps/multi-drive-copy-settings.jpg",
        alt: "コピー先ドライブと相対パスを指定する設定画面",
        cap: "設定",
      },
      {
        src: "/apps/multi-drive-copy-result.jpg",
        alt: "ドライブごとのコピー結果と照合結果の一覧",
        cap: "結果",
      },
    ],
    downloads: [
      {
        label: "Microsoft Store で入手",
        href: "https://apps.microsoft.com/detail/9mtxt2dwfqss",
        note: "自動更新",
        primary: true,
      },
      {
        label: "EXE をダウンロード",
        href: "https://github.com/tonbiattack/multi-drive-copy/releases/download/v2.8.0/mdcw.exe",
        note: "v2.8.0・4.3MB",
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/multi-drive-copy/releases",
        note: "過去のバージョン",
      },
    ],
  },
  {
    name: "garmin-media-sync",
    href: "https://github.com/tonbiattack/garmin-media-sync",
    icon: "/apps/garmin-media-sync-icon.png",
    meta: "C#・Windows・MIT",
    description:
      "Garmin Forerunner 165 Music向けのWindows用メディア管理アプリです。USB経由で端末の音声ファイルを転送・削除し、ポッドキャストをエピソード順に整理します。",
    downloads: [
      {
        label: "ZIP をダウンロード",
        href: "https://github.com/tonbiattack/garmin-media-sync/releases/download/v0.1.0/GarminMediaSync-v0.1.0-win-x64.zip",
        note: "v0.1.0・63MB",
        primary: true,
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/garmin-media-sync/releases",
        note: "過去のバージョン",
      },
    ],
  },
  {
    name: "sanwa-keypad-configurator",
    href: "https://github.com/tonbiattack/sanwa-keypad-configurator",
    icon: "/apps/sanwa-icon.png",
    meta: "Go・Windows",
    description:
      "SANWAのテンキー付きキーボード向けに、キー割り当てを読み書きするWindowsアプリです。ベンダー製ソフトを入れずに設定を変更できます。",
  },
  {
    name: "agent-config-sync",
    href: "https://github.com/tonbiattack/agent-config-sync",
    meta: "PowerShell・Windows",
    description:
      "Codex・Claude Code・Cursorなど複数のAIコーディングツールの設定ファイルを、1か所の正本から各ツールへ同期するスクリプトです。",
  },
  {
    name: "dsh-agent-bridge",
    href: "https://github.com/tonbiattack/dsh-agent-bridge",
    meta: "TypeScript・MIT",
    description:
      "DeepSeek Harnessのセッションを、外部のエディタやCIから操作するためのブリッジです。",
  },
  {
    name: "link-watcher",
    href: "https://github.com/tonbiattack/link-watcher",
    meta: "Python・GitHub Actions・MIT",
    description:
      "Webページのリンクを定期的に取得し、新しく増えたリンクだけをLINEに通知するツールです。GitHub Actionsの定期実行でもCLIでも動きます。",
  },
  {
    name: "recursive-unzip",
    href: "https://github.com/tonbiattack/recursive-unzip",
    meta: "Go・CLI",
    description:
      "Explorerで選んだZIPを、中に入っているZIPがなくなるまで再帰的に展開するGo製CLIです。元のZIPは既定では削除しません。",
  },
];

const CONTRIBUTIONS: Entry[] = [
  {
    name: "dsh-auto-continue",
    href: "https://github.com/HsiangNianian/dsh-auto-continue/pull/98",
    meta: "HsiangNianian/dsh-auto-continue・マージ済み",
    description:
      "自走ループがモデルの完了報告を無視して続く問題を修正しました。停止条件の判定を追加し、20ファイル・約470行の変更になっています。",
  },
  {
    name: "dsh-mobile",
    href: "https://github.com/saya-ch/dsh-mobile/pull/477",
    meta: "saya-ch/dsh-mobile・マージ済み",
    description:
      "1,000以上のスターが付くDSHのモバイル接続プラグインで、プラグイン・Androidアプリ・Windowsクライアントの日本語UI文言を整理しました。",
  },
  {
    name: "muse-auto-approve",
    href: "https://github.com/homieyangg/muse-auto-approve/pull/7",
    meta: "homieyangg/muse-auto-approve・マージ済み",
    description:
      "Museの承認カードを自動で許可するChrome拡張に、日本語UIと承認カードへの対応を追加しました。19ファイル・約950行の変更です。",
  },
  {
    name: "TokenTracker",
    href: "https://github.com/xiufengsun/TokenTracker/pull/1308",
    meta: "xiufengsun/TokenTracker・マージ済み",
    description:
      "AIコーディングツールの利用量を追跡するTokenTrackerのダッシュボードに、Command Codeの月次クレジット利用枠を追加しました。公式CLIと同じ計算方法で、利用量とリセット日時を表示します。",
  },
  {
    name: "TokenTracker",
    href: "https://github.com/xiufengsun/TokenTracker/pull/1307",
    meta: "xiufengsun/TokenTracker・マージ済み",
    description:
      "TokenTrackerのLimits画面に、OpenKodoのローリング5時間・7日・月次のクレジット利用枠を追加しました。APIキーの解決順、ドル建て表示、macOSアプリ側の表示まで含めて31ファイル・約1,400行の変更です。",
  },
];

const WRITING = [
  { label: "Zenn", href: "https://zenn.dev/tonbi_attack" },
  { label: "Qiita", href: "https://qiita.com/tonbi_attack" },
  {
    label: "GitHub のリポジトリ",
    href: "https://github.com/tonbiattack?tab=repositories",
  },
];

const STACK: { label: string; items: string[] }[] = [
  {
    label: "言語",
    items: ["TypeScript", "JavaScript", "Go", "Python", "Java", "Rust", "C#", "Kotlin"],
  },
  {
    label: "フロントエンド",
    items: ["React", "Next.js", "Astro", "Vite", "Tailwind CSS"],
  },
  {
    label: "デスクトップ・モバイル",
    items: ["Tauri", "Wails", "Android（Jetpack Compose）", "WPF", "WinForms"],
  },
  {
    label: "ツール・基盤",
    items: [
      "SQLite",
      "GitHub Actions",
      "GitHub Pages",
      "Chrome 拡張機能（Manifest V3）",
      "DSH プラグイン・MCP",
    ],
  },
];

const CONTACT = {
  email: "teni213638395636@gmail.com",
  note: "仕事の相談はメールが一番早いです。2営業日以内に返信します。",
};

function Arrow() {
  return (
    <svg
      className="arrow"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/**
 * Captures on a horizontal rail. Each frame is bottom-trimmed to one height so a
 * portrait phone shot and a landscape window sit on the same baseline without
 * being stretched. The first frames load eagerly; the rest wait for the scroll.
 */
function Shots({ shots, size = "wide" }: { shots?: Shot[]; size?: "wide" | "phone" }) {
  if (!shots || shots.length === 0) return null;

  return (
    <div className={`shots shots-${size}`}>
      {shots.map((shot, index) => (
        <figure className="shot" key={shot.src}>
          <span className="shot-frame">
            <img
              src={shot.src}
              alt={shot.alt}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
            />
          </span>
          {shot.cap ? <figcaption>{shot.cap}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}

function SiteList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="site-list">
      {entries.map((entry) => (
        <li className="site" key={entry.name}>
          <a className="site-link" href={entry.href} target="_blank" rel="noreferrer">
            <span className="site-name">
              {entry.name}
              <Arrow />
            </span>
            <span className="site-meta">{entry.meta}</span>
            <span className="site-desc">{entry.description}</span>
          </a>
          <DemoVideo demo={entry.demo} />
          <Shots shots={entry.shots} />
        </li>
      ))}
    </ul>
  );
}

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="entry-list">
      {entries.map((entry) => (
        <li className="entry" key={entry.href}>
          <a className="entry-link" href={entry.href} target="_blank" rel="noreferrer">
            {entry.icon ? (
              <img
                className="entry-icon"
                src={entry.icon}
                alt=""
                width={30}
                height={30}
              />
            ) : null}
            <span className="entry-text">
              <span className="entry-name">
                {entry.name}
                <Arrow />
              </span>
              <span className="entry-meta">{entry.meta}</span>
              <span className="entry-desc">{entry.description}</span>
            </span>
          </a>
          <DemoVideo demo={entry.demo} />
          <Shots shots={entry.shots} />
          {entry.downloads?.length ? (
            <ul className="download-row">
              {entry.downloads.map((dl) => (
                <li key={dl.href}>
                  <a
                    className={dl.primary ? "download-main" : "download"}
                    href={dl.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{dl.label}</span>
                    <span className="download-note">{dl.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function AppList({ apps }: { apps: App[] }) {
  return (
    <ul className="app-list">
      {apps.map((app) => (
        <li className="app" key={app.name}>
          <div className="app-head">
            <a className="app-title" href={app.href} target="_blank" rel="noreferrer">
              <img className="app-icon" src={app.icon} alt="" width={32} height={32} />
              <span className="app-name">{app.name}</span>
              <Arrow />
            </a>
            <span className="app-platform">{app.platform}</span>
          </div>
          <p className="app-desc">{app.description}</p>

          {app.wide || app.tall?.length ? (
            <div
              className={`app-frame${app.wide && app.tall?.length ? " app-frame-split" : ""}`}
            >
              {app.wide ? (
                <figure className="shot shot-wide">
                  <img
                    src={app.wide.src}
                    alt={app.wide.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ) : null}
              {app.tall?.length ? <Shots shots={app.tall} size="phone" /> : null}
            </div>
          ) : null}

          <ul className="download-row">
            {app.downloads.map((dl) => (
              <li key={dl.href}>
                <a
                  className={dl.primary ? "download-main" : "download"}
                  href={dl.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{dl.label}</span>
                  <span className="download-note">{dl.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        本文へ移動
      </a>

      <header className="site-header">
        <div className="header-inner">
          <h1 className="wordmark">
            <img src="/mark.png" alt="" width={26} height={26} />
            Tonbiattack
          </h1>
          <nav className="header-nav" aria-label="連絡先とリンク">
            <a className="header-link" href="#contact">
              仕事の依頼
            </a>
            <a
              className="header-link"
              href="https://github.com/tonbiattack"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <Arrow />
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <p className="lead">
          自分で作って公開しているサイト・アプリ・OSSの一覧です。アプリはここから直接ダウンロードできます。
        </p>

        <section aria-labelledby="sites-title">
          <h2 id="sites-title">サイト</h2>
          <SiteList entries={SITES} />
        </section>

        <section aria-labelledby="tests-title">
          <h2 id="tests-title">by Tests</h2>
          <p className="section-desc">
            言語仕様や標準ライブラリの落とし穴を、実行できるテストと並べて読む教材です。テストはリポジトリでそのまま実行できます。
          </p>
          <ul className="test-list">
            {BY_TESTS.map((item) => (
              <li className="test-item" key={item.label}>
                <a
                  className="test-link"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="shot-frame">
                    <img
                      src={item.shot.src}
                      alt={item.shot.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="test-name">
                    {item.label} by Tests
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="apps-title">
          <h2 id="apps-title">アプリ</h2>
          <AppList apps={APPS} />
        </section>

        <section aria-labelledby="extensions-title">
          <h2 id="extensions-title">Chrome 拡張機能</h2>
          <ul className="ext-list">
            {EXTENSIONS.map((ext) => (
              <li className="ext" key={ext.name}>
                <a className="ext-link" href={ext.href} target="_blank" rel="noreferrer">
                  <img
                    className="ext-icon"
                    src={ext.icon}
                    alt=""
                    width={30}
                    height={30}
                  />
                  <span className="ext-text">
                    <span className="ext-name">
                      {ext.name}
                      <Arrow />
                    </span>
                    <span className="ext-meta">{ext.meta}</span>
                    <span className="ext-desc">{ext.description}</span>
                  </span>
                </a>
                <Shots shots={ext.shots} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="oss-title">
          <h2 id="oss-title">OSS・開発ツール</h2>
          <p className="section-desc">
            日常的に使う小さなツールからAIエージェント向けの拡張まで、ソースコードごと公開しています。
          </p>
          <EntryList entries={OSS} />
        </section>

        <section aria-labelledby="contributions-title">
          <h2 id="contributions-title">OSSへのコントリビュート</h2>
          <p className="section-desc">
            他者のリポジトリにマージされた変更です。直近はDeepSeek
            Harnessまわりのプラグインを中心に、不具合修正や日本語UIの改善を送っています。
          </p>
          <img
            className="contrib-graph"
            src="https://raw.githubusercontent.com/tonbiattack/tonbiattack/main/assets/oss-contributions-light.svg"
            alt="マージ済みプルリクエストの追加・削除行数をリポジトリごとに示したグラフ"
            loading="lazy"
          />
          <EntryList entries={CONTRIBUTIONS} />
          <p className="section-foot">
            ほかに
            <a href="https://github.com/geguanming/dsh-office-plugin/pull/3">
              dsh-office-plugin
            </a>
            と
            <a href="https://github.com/barcia/garmin-mcp/pulls?q=is%3Apr+author%3Atonbiattack">
              barcia/garmin-mcp
            </a>
            と
            <a href="https://github.com/Jensen-Yao/dsh-model-palette/pull/14">
              Jensen-Yao/dsh-model-palette
            </a>
            と
            <a href="https://github.com/shellgei/shellgei160/pull/82">
              shellgei/shellgei160
            </a>
            にPRを提出しています（レビュー待ち）。
            <a href="https://github.com/search?q=author%3Atonbiattack+is%3Apr+is%3Amerged&type=pullrequests">
              GitHubでマージ済みのPRを見る
            </a>
            。プロフィールの
            <a href="https://github.com/tonbiattack">github.com/tonbiattack</a>
            にも、マージ済みPRの行数をグラフでまとめています。
          </p>
        </section>

        <section aria-labelledby="stack-title">
          <h2 id="stack-title">技術スタック</h2>
          <p className="section-desc">
            掲載しているサイトとアプリで使っている主な技術です。
          </p>
          <dl className="stack-list">
            {STACK.map((group) => (
              <div className="stack-group" key={group.label}>
                <dt className="stack-label">{group.label}</dt>
                <dd>
                  <ul className="stack-items">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">仕事の依頼</h2>
          <p className="section-desc">
            業務委託・転職のご相談を受け付けています。TypeScript / Go /
            Javaを中心に、UI・BFF・バックエンドの横断開発からAIを前提にした開発環境づくり、設計から実装・テストまで対応します。
          </p>
          <p className="contact-note">{CONTACT.note}</p>
          <div className="download-row">
            <a className="download-main" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <a
              className="download"
              href="https://www.linkedin.com/in/tonbiattack/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <Arrow />
            </a>
            <a
              className="download"
              href="https://findy-code.io/me/career-skills"
              target="_blank"
              rel="noreferrer"
            >
              Findy
              <Arrow />
            </a>
            <a
              className="download"
              href="https://github.com/tonbiattack"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <Arrow />
            </a>
          </div>
        </section>

        <section aria-labelledby="writing-title">
          <h2 id="writing-title">書いたもの</h2>
          <ul className="link-row">
            {WRITING.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 Daichi Toyooka</span>
        <span>
          仕事の依頼は <a href={`mailto:${CONTACT.email}`}>メール</a> まで
        </span>
        <span>
          ソースコードは{" "}
          <a
            href="https://github.com/tonbiattack/tonbiattack.github.io"
            target="_blank"
            rel="noreferrer"
          >
            MIT ライセンス
          </a>
        </span>
      </footer>
    </div>
  );
}
