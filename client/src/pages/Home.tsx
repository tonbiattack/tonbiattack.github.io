/**
 * Index of published services. One column, hairline rules, links only.
 */

type Entry = {
  name: string;
  href: string;
  meta: string;
  description: string;
  icon?: string;
  screenshot?: string;
};

const SITES: Entry[] = [
  {
    name: "AI Plan Radar",
    href: "https://tonbiattack.github.io/ai-plan-radar/",
    meta: "tonbiattack.github.io/ai-plan-radar",
    description:
      "AIコーディングサービスの料金・対応モデル・利用枠を、公式の出典と確認日つきで比較できるサイトです。",
  },
  {
    name: "Free Model Radar",
    href: "https://tonbiattack.github.io/free-model-radar/",
    meta: "tonbiattack.github.io/free-model-radar",
    description:
      "無料枠のあるLLM APIを、レート制限・ツール呼び出しの対応・実機での検証状態で比較できるサイトです。",
  },
  {
    name: "Type Rush",
    href: "https://tonbiattack.github.io/type-rush/",
    meta: "tonbiattack.github.io/type-rush",
    description:
      "ひらがなの短文を5問入力し、クリアまでの時間を計るタイピングゲームです。記録はブラウザに保存されます。",
  },
  {
    name: "UI Rush",
    href: "https://tonbiattack.github.io/ui-rush/",
    meta: "tonbiattack.github.io/ui-rush",
    description:
      "操作できるデモを見て、UIコンポーネントの名前を4択で答えるクイズです。用語50語とキーボード操作10問を収録しています。",
  },
  {
    name: "Type Duel",
    href: "https://tonbiattack.github.io/type-duel/",
    meta: "tonbiattack.github.io/type-duel",
    description:
      "TypeScriptの型を読んで、代入できるか一瞬で見抜く短時間パズルゲームです。Duel・Infer・Detectiveの3モード、全147問をコンパイラで検証しています。",
  },
  {
    name: "Query Rush",
    href: "https://tonbiattack.github.io/query-rush/",
    meta: "tonbiattack.github.io/query-rush",
    description:
      "絞り込み前後のテーブルを見て、どのWHEREでそうなったかを4択で当てるSQL認識ゲームです。1問5秒、60秒のタイムアタックで遊べます。",
  },
  {
    name: "SQL探偵：ログの死角",
    href: "https://tonbiattack.github.io/sql-detective/",
    meta: "tonbiattack.github.io/sql-detective",
    description:
      "ランダム生成されたログDBから証拠をたどり、犯人を1人告発する推理ゲームです。ブラウザ版に加えて、SQLを書いて解くCLI版があります。",
  },
  {
    name: "Brutal Filter",
    href: "https://tonbiattack.github.io/brutal-filter/",
    meta: "tonbiattack.github.io/brutal-filter",
    description:
      "希望条件に当てはまる人が日本に何人いるかを、公的統計から推計するWebアプリです。条件を動かしながら規模感を確かめられます。",
  },
  {
    name: "応用アルゴリズム図鑑",
    href: "https://tonbiattack.github.io/algo-patterns/",
    meta: "tonbiattack.github.io/algo-patterns",
    description:
      "アルゴリズムの解法パターンを、入力→比較→更新→出力の流れで一手ずつ追える学習サイトです。実行トレースがコードの行と同期して再生され、ログイン不要でブラウザ内だけで動きます。",
  },
  {
    name: "Security Visualizer",
    href: "https://tonbiattack.github.io/security-visualizer/",
    meta: "tonbiattack.github.io/security-visualizer",
    description:
      "Webセキュリティの仕組みを、図解と模擬操作で確かめる教材サイトです。対策前と対策後を同じ条件で切り替えられ、21本の教材と23件のCWE付き逆引きを収録しています。",
  },
  {
    name: "Pace Vision",
    href: "https://tonbiattack.github.io/pace-vision/",
    meta: "tonbiattack.github.io/pace-vision",
    description:
      "目標ペースで走ると景色がどれくらいの速さで流れるかを、一人称視点の3Dで確かめるランニング用シミュレータです。3:00〜10:00/kmを1秒単位で設定でき、GPXを読み込めば実際のタイムと500mごとに比較できます。",
  },
  {
    name: "Local Memo Diff",
    href: "https://tonbiattack.github.io/local-memo-diff/",
    meta: "tonbiattack.github.io/local-memo-diff",
    description:
      "ブラウザだけで動く、localStorage保存のメモと行単位Diffツールです。入力内容は外部に送信されません。",
  },
];

const BY_TESTS = [
  { label: "Go", href: "https://tonbiattack.github.io/go-by-tests/" },
  { label: "Python", href: "https://tonbiattack.github.io/python-by-tests/" },
  { label: "Java", href: "https://tonbiattack.github.io/java-by-tests/" },
  { label: "TypeScript", href: "https://tonbiattack.github.io/typescript-by-tests/" },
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
  icon?: string;
  platform: string;
  description: string;
  screenshots: { src: string; alt: string }[];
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
    screenshots: [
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
    platform: "Android",
    description:
      "大量の画像をフォルダ単位で素早く閲覧するAndroid向けの画像ビューアです。起動・復帰・戻る操作で待たせないことを優先しています。",
    screenshots: [
      {
        src: "/apps/pictobi-folders.jpg",
        alt: "PictobiDemoフォルダと12枚の画像が表示されたフォルダ一覧",
      },
      {
        src: "/apps/pictobi-grid.jpg",
        alt: "001から012までの色違いタイルが並ぶグリッド表示",
      },
    ],
    downloads: [
      {
        label: "APK をダウンロード",
        href: "https://github.com/tonbiattack/fastest-picture-viewer/releases/download/v0.7.0/Pictobi-0.7.0.apk",
        note: "v0.7.0・4.5MB",
        primary: true,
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
    platform: "Android",
    description:
      "Muse（muse.ai）の承認カードを、許可した低リスクの操作だけ自動で承認する非公式Androidクライアントです。信頼していない相手は自動で押さず、まとめて確認できます。",
    screenshots: [
      {
        src: "/apps/muse-auto-approve-android.png",
        alt: "notion.soへのアクセスを許可するか尋ねる承認カードと、今回だけ・常に許可のボタン",
      },
    ],
    downloads: [
      {
        label: "APK をダウンロード",
        href: "https://github.com/tonbiattack/muse-auto-approve-android/releases/download/v0.1.3/muse-auto-approve-v0.1.3.apk",
        note: "v0.1.3・1.5MB",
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
    screenshots: [
      {
        src: "/apps/device-warden.jpg",
        alt: "端末・ADB接続状態・利用可否・確保者が並ぶDevice Wardenの一覧画面",
      },
    ],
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
    screenshots: [
      {
        src: "/apps/zipsweep.jpg",
        alt: "判定・名前・アーカイブ・解凍済みフォルダ・サイズが並ぶZipSweepのスキャン結果",
      },
    ],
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
    screenshots: [
      {
        src: "/apps/zip-scope.jpg",
        alt: "ZIP内の画像を1枚表示し、上部にページ送りと倍率が並ぶZipScopeのビューア画面",
      },
    ],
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
    screenshots: [],
    downloads: [
      {
        label: "APK をダウンロード",
        href: "https://github.com/tonbiattack/soundcore-switch/releases/download/v0.1.2/app-debug.apk",
        note: "v0.1.2・12MB",
        primary: true,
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
    platform: "Windows",
    description:
      "アプリ・ゲームごとに音声の出力先とミュートを切り替える常駐アプリです。登録したアプリはトレイ常駐のまま出力先を自動で維持し、設定はWindowsの音声ポリシーAPIを使って追加ツールなしで行います。",
    screenshots: [],
    downloads: [
      {
        label: "ZIP をダウンロード",
        href: "https://github.com/tonbiattack/game-audio-manager/releases/download/v2.0.0/game-audio-manager-2.0.0-win-x64.zip",
        note: "v2.0.0・73MB",
        primary: true,
      },
      {
        label: "リリース一覧",
        href: "https://github.com/tonbiattack/game-audio-manager/releases",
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
  screenshot?: string;
};

const EXTENSIONS: Extension[] = [
  {
    name: "Arrow Button Mapper",
    href: "https://chromewebstore.google.com/detail/ejnlggdofblmjagoeijifpjggmgjcibj",
    icon: "/apps/arrow-button-mapper-icon.png",
    meta: "Chrome ウェブストア",
    description:
      "Webページのリンクやボタンを、キーボードの左右キーで辿れるようにするChrome拡張機能です。サイトごとに操作対象を登録できます。",
    screenshot: "/apps/arrow-button-mapper.jpg",
  },
  {
    name: "GitHub Bulk Cloner",
    href: "https://chromewebstore.google.com/detail/gnahjocpcgihifhdgoabhednldpcdpgg",
    icon: "/apps/github-bulk-cloner-icon.png",
    meta: "Chrome ウェブストア",
    description:
      "GitHubのリポジトリ一覧で欲しいものにチェックを付けると、その場でWindowsの指定フォルダへgit cloneする拡張機能です。Go製のネイティブホストで動作します。",
    screenshot: "/apps/github-bulk-cloner.jpg",
  },
  {
    name: "GitHub Repo Sorter",
    href: "https://chromewebstore.google.com/detail/kdfckoloaojcpjpabbcjlbiekiafdmom",
    icon: "/apps/github-repo-sorter-icon.png",
    meta: "Chrome ウェブストア",
    description:
      "GitHubのプロフィール画面で、リポジトリ一覧を「最近の活動」順に並べ替える拡張機能です。作成・フォーク・プッシュを同じ活動として扱います。",
  },
];

const OSS: Entry[] = [
  {
    name: "dsh-workspace-project-labels",
    href: "https://github.com/tonbiattack/dsh-workspace-project-labels",
    meta: "DeepSeek Harness プラグイン・MIT",
    description:
      "DeepSeek HarnessのWeb GUIで、セッションごとのプロジェクト名を色付きのチップで表示するプラグインです。サイドバーを1本の一覧にしていても、どの作業がどのプロジェクトのものか分かります。",
  },
  {
    name: "github-fork-autopilot",
    href: "https://github.com/tonbiattack/github-fork-autopilot",
    meta: "Go・MIT",
    description:
      "フォークを検知し、リポジトリを読み取り専用で分析して日本語のIssueを作る常駐ツールです。既定はdry-runで、AIプロバイダーはOpenAI互換APIとローカルCLIを切り替えられます。",
  },
  {
    name: "Balatro AI",
    href: "https://github.com/tonbiattack/balatro-ai",
    meta: "Python・LLM エージェント",
    description:
      "LLMと数値ツールだけでBalatroをクリアするbotです。Black Deck / Gold Stakeを2つのシードで突破し、判断の全トレースを公開しています。",
  },
  {
    name: "link-watcher",
    href: "https://github.com/tonbiattack/link-watcher",
    meta: "Python・GitHub Actions・MIT",
    description:
      "Webページのリンクを定期的に取得し、新しく増えたリンクだけをLINEに通知するツールです。GitHub Actionsの定期実行でもCLIでも動きます。",
  },
  {
    name: "Web State Inspector",
    href: "https://github.com/tonbiattack/web-state-inspector",
    meta: "Chrome DevTools 拡張",
    description:
      "操作・状態変更・通信・例外をTimelineにまとめ、AIに渡せる形で書き出すChrome DevTools拡張です。収集した内容は外部に送信しません。",
  },
  {
    name: "multi-drive-copy",
    href: "https://github.com/tonbiattack/multi-drive-copy",
    meta: "PowerShell・WinForms",
    description:
      "選んだファイルを複数ドライブの同じ相対パスへ一括コピーし、SHA-256が全ドライブで一致したコピー元だけをごみ箱へ移せるWindowsツールです。",
  },
  {
    name: "recursive-unzip",
    href: "https://github.com/tonbiattack/recursive-unzip",
    meta: "Go・CLI",
    description:
      "Explorerで選んだZIPを、中に入っているZIPがなくなるまで再帰的に展開するGo製CLIです。元のZIPは既定では削除しません。",
  },
  {
    name: "site-scout",
    href: "https://github.com/tonbiattack/site-scout",
    meta: "Go・MIT",
    description:
      "地域・業種・キーワードからWebサイトの候補を集めて診断し、改善余地を一覧で確認するローカルツールです。有料APIも外部AIも使わず、データは手元のSQLiteにだけ保存します。",
  },
  {
    name: "github-fork-issue",
    href: "https://github.com/tonbiattack/github-fork-issue",
    meta: "Chrome 拡張・MIT",
    description:
      "GitHubのリポジトリを全ブランチごとフォークし、Issuesを有効化して、保存したフォルダへ1クリックでcloneするChrome拡張です。ネイティブメッセージングでgitを呼び出します。",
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
];

const WRITING = [
  { label: "Zenn", href: "https://zenn.dev/tonbi_attack" },
  { label: "Qiita", href: "https://qiita.com/tonbi_attack" },
  {
    label: "GitHub のリポジトリ",
    href: "https://github.com/tonbiattack?tab=repositories",
  },
];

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

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="entry-list">
      {entries.map((entry) => (
        <li key={entry.name}>
          <a className="entry" href={entry.href} target="_blank" rel="noreferrer">
            <span className="entry-name">
              {entry.name}
              <Arrow />
            </span>
            <span className="entry-meta">{entry.meta}</span>
            <span className="entry-desc">{entry.description}</span>
          </a>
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

        <section aria-labelledby="about-title">
          <h2 id="about-title">プロフィール</h2>
          <p className="section-desc">
            ソフトウェアエンジニアの豊岡大知です。現在は株式会社リツアンSTCで、大手通信キャリアの店舗向け接客・契約参照システムの刷新に参画し、Nuxt
            3／Vue／TypeScriptの画面からNestJSのBFF、Spring
            BootのバックエンドAPIまで横断して担当しています。前職の株式会社セレス（子会社マーキュリーへ出向）では暗号資産取引所のバックエンドをGoで、株式会社KMCでは製造業向け基幹システムをJava／VB.NETで開発しました。
          </p>
          <p className="section-desc">
            得意なのはデバッグと構造改善、そしてAIを前提にした開発です。OOM障害やバッチのデッドロック、ミドルウェアのバージョン差によるJPA挙動不一致など、コード・DB・ミドルウェアをまたぐ不具合調査を得意としています。開発ではCodexを主力にGitHub
            CopilotとClaude
            Codeを使い分け、指示書やSkillsにプロジェクト固有の知識を蓄積しながら実装を進めています。
          </p>
        </section>

        <section aria-labelledby="sites-title">
          <h2 id="sites-title">サイト</h2>
          <EntryList entries={SITES} />
        </section>

        <section aria-labelledby="tests-title">
          <h2 id="tests-title">by Tests</h2>
          <p className="section-desc">
            言語仕様や標準ライブラリの落とし穴を、実行できるテストと並べて読む教材です。テストはリポジトリでそのまま実行できます。
          </p>
          <ul className="link-row">
            {BY_TESTS.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="apps-title">
          <h2 id="apps-title">アプリ</h2>
          <ul className="app-list">
            {APPS.map((app) => (
              <li className="app" key={app.name}>
                <div className="app-head">
                  {app.icon ? (
                    <img
                      className="app-icon"
                      src={app.icon}
                      alt=""
                      width={28}
                      height={28}
                    />
                  ) : null}
                  <h3 className="app-name">
                    <a href={app.href} target="_blank" rel="noreferrer">
                      {app.name}
                      <Arrow />
                    </a>
                  </h3>
                  <span className="app-platform">{app.platform}</span>
                </div>
                <p className="app-desc">{app.description}</p>
                {app.screenshots.length > 0 ? (
                  <div className="app-shots">
                    {app.screenshots.map((shot) => (
                      <img
                        key={shot.src}
                        className="app-shot"
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                      />
                    ))}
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
        </section>

        <section aria-labelledby="extensions-title">
          <h2 id="extensions-title">Chrome 拡張機能</h2>
          <ul className="entry-list">
            {EXTENSIONS.map((ext) => (
              <li key={ext.name}>
                <a
                  className="entry entry-with-icon"
                  href={ext.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    className="entry-icon"
                    src={ext.icon}
                    alt=""
                    width={28}
                    height={28}
                  />
                  <span className="entry-text">
                    <span className="entry-name">
                      {ext.name}
                      <Arrow />
                    </span>
                    <span className="entry-meta">{ext.meta}</span>
                    <span className="entry-desc">{ext.description}</span>
                    {ext.screenshot ? (
                      <img
                        className="entry-shot"
                        src={ext.screenshot}
                        alt=""
                        loading="lazy"
                      />
                    ) : null}
                  </span>
                </a>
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
          <EntryList entries={CONTRIBUTIONS} />
          <p className="section-foot">
            ほかに
            <a href="https://github.com/barcia/garmin-mcp/pulls?q=is%3Apr+author%3Atonbiattack">
              barcia/garmin-mcp
            </a>
            と
            <a href="https://github.com/Jensen-Yao/dsh-model-palette/pull/14">
              Jensen-Yao/dsh-model-palette
            </a>
            にPRを提出しています（レビュー待ち）。
            <a href="https://github.com/search?q=author%3Atonbiattack+is%3Apr+is%3Amerged&type=pullrequests">
              GitHubでマージ済みのPRを見る
            </a>
          </p>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">仕事の依頼</h2>
          <p className="section-desc">
            業務委託・転職のご相談を受け付けています。TypeScript / Go /
            Javaを中心に、UI・BFF・バックエンドの横断開発からAIを前提にした開発環境づくり、設計から実装・テストまで対応します。
          </p>
          <div className="download-row">
            <a className="download-main" href="mailto:teni213638395636@gmail.com">
              メールを送る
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
          仕事の依頼は <a href="mailto:teni213638395636@gmail.com">メール</a> まで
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
