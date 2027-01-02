import type { HomeContent } from "./types";

export const zh: HomeContent = {
  switches: [
    { lang: "ja", htmlLang: "ja", label: "日本語", href: "/" },
    { lang: "en", htmlLang: "en", label: "English", href: "/en/" },
  ],
  demoLabels: {
    play: "播放演示",
    pause: "暂停演示",
    playShort: "播放",
    pauseShort: "暂停",
    duration: (seconds) => `（${seconds}秒）`,
  },
  skipLink: "跳到正文",
  navLabel: "联系方式与链接",
  contactNav: "工作委托",
  lead: "这里汇总了我自己制作并公开的网站、应用和开源项目。应用可以直接从这里下载。",
  sitesTitle: "网站",
  testsTitle: "by Tests",
  testsDesc:
    "把语言规范和标准库中的陷阱与可运行的测试放在一起阅读的教材。测试可以直接在仓库中运行。",
  appsTitle: "应用",
  extensionsTitle: "Chrome 扩展",
  ossTitle: "开源项目与开发工具",
  ossDesc: "从日常使用的小工具到面向 AI 代理的扩展，全部公开源代码。",
  contributionsTitle: "开源贡献",
  contributionsDesc:
    "已合并到他人仓库的改动，也包括在 Issue 中报告并得到维护者确认的缺陷原因调查。最近主要向 DeepSeek Harness 相关的插件提交缺陷修复和日语 UI 改进。",
  contributionsGraphAlt: "按仓库统计已合并拉取请求的新增与删除行数的图表",
  contributionsFoot: [
    { text: "此外，我还向 " },
    {
      link: {
        href: "https://github.com/geguanming/dsh-office-plugin/pull/3",
        label: "dsh-office-plugin",
      },
    },
    { text: "、" },
    {
      link: {
        href: "https://github.com/barcia/garmin-mcp/pulls?q=is%3Apr+author%3Atonbiattack",
        label: "barcia/garmin-mcp",
      },
    },
    { text: "、" },
    {
      link: {
        href: "https://github.com/Jensen-Yao/dsh-model-palette/pull/14",
        label: "Jensen-Yao/dsh-model-palette",
      },
    },
    { text: " 和 " },
    {
      link: {
        href: "https://github.com/shellgei/shellgei160/pull/82",
        label: "shellgei/shellgei160",
      },
    },
    { text: " 和 " },
    {
      link: {
        href: "https://github.com/xiufengsun/TokenTracker/pulls?q=is%3Apr+author%3Atonbiattack",
        label: "xiufengsun/TokenTracker",
      },
    },
    { text: "和" },
    {
      link: {
        href: "https://github.com/Ling0727-ai/dsh-plugin-rtk-hooks/pull/1",
        label: "Ling0727-ai/dsh-plugin-rtk-hooks",
      },
    },
    { text: "和" },
    {
      link: {
        href: "https://github.com/jackwener/OpenCLI/pull/3168",
        label: "jackwener/OpenCLI",
      },
    },
    { text: " 提交了拉取请求（等待审核）。" },
    {
      link: {
        href: "https://github.com/search?q=author%3Atonbiattack+is%3Apr+is%3Amerged&type=pullrequests",
        label: "在 GitHub 查看已合并的 PR",
      },
    },
    { text: "。我的个人资料 " },
    { link: { href: "https://github.com/tonbiattack", label: "github.com/tonbiattack" } },
    { text: " 也用图表汇总了已合并 PR 的行数。" },
  ],
  stackTitle: "技术栈",
  stackDesc: "这里列出的网站和应用使用的主要技术。",
  contactTitle: "工作委托",
  contactDesc:
    "接受业务委托和求职咨询。以 TypeScript / Go / Java 为主，涵盖 UI、BFF、后端的跨层开发，以及以 AI 为前提的开发环境搭建，从设计到实现、测试均可对应。",
  writingTitle: "文章",
  footerContactLabel: "工作委托请",
  footerContactLink: "发邮件",
  footerContactAfter: "联系",
  footerSourceLabel: "源代码采用",
  footerSourceLink: "MIT 许可证",
  footerSourceAfter: "",
  errorTitle: "无法显示页面",
  errorBody: "加载时发生错误。请重新加载。",
  errorReload: "重新加载",
  byTests: [
    {
      label: "Go",
      href: "https://tonbiattack.github.io/go-by-tests/",
      shot: {
        src: "/apps/go-by-tests.jpg",
        alt: "Go by Tests 首页，左侧是教材目录，右侧是“用测试观察 Go 的行为。”的标题",
      },
    },
    {
      label: "Python",
      href: "https://tonbiattack.github.io/python-by-tests/",
      shot: {
        src: "/apps/python-by-tests.jpg",
        alt: "Python by Tests 首页，左侧是观察项目列表，右侧是“用测试观察 Python 的行为。”的标题",
      },
    },
    {
      label: "Java",
      href: "https://tonbiattack.github.io/java-by-tests/",
      shot: {
        src: "/apps/java-by-tests.jpg",
        alt: "Java by Tests 首页，左侧是观察项目列表，右侧是“用测试观察 Java 的行为。”的标题",
      },
    },
    {
      label: "TypeScript",
      href: "https://tonbiattack.github.io/typescript-by-tests/",
      shot: {
        src: "/apps/typescript-by-tests.jpg",
        alt: "TypeScript by Tests 首页，左侧是观察项目列表，右侧是“用测试观察 TypeScript 的行为。”的标题",
      },
    },
  ],
  sites: [
    {
      name: "算法图鉴",
      href: "https://tonbiattack.github.io/algo-patterns/",
      meta: "tonbiattack.github.io/algo-patterns",
      description:
        "按输入→比较→更新→输出的流程逐步追踪算法解法的学习网站。执行轨迹会与代码行同步播放，无需登录，完全在浏览器中运行。",
      shots: [
        {
          src: "/apps/algo-patterns-home.jpg",
          alt: "算法图鉴首页，展示解法图轨迹和收录数量",
          cap: "首页",
        },
        {
          src: "/apps/algo-patterns-lesson.jpg",
          alt: "用图示逐步展示 Dijkstra 算法更新过程的教材页面",
          cap: "教材",
        },
        {
          src: "/apps/algo-patterns-quiz.jpg",
          alt: "询问解法选择的测验页面",
          cap: "测验",
        },
      ],
    },
    {
      name: "Security Visualizer",
      href: "https://tonbiattack.github.io/security-visualizer/",
      meta: "tonbiattack.github.io/security-visualizer",
      description:
        "通过图解和模拟操作来理解 Web 安全机制的教材网站。可以在相同条件下切换防护前后，收录 21 篇教材和 23 条带 CWE 的逆向查询。",
      demo: {
        src: "/demos/security-visualizer.mp4",
        poster: "/demos/security-visualizer.jpg",
        width: 960,
        height: 600,
        label: "尝试 XSS 输入并观察输出变化",
      },
      shots: [
        {
          src: "/apps/security-visualizer-home.jpg",
          alt: "Security Visualizer 首页，排列着教材搜索和分类",
          cap: "首页",
        },
        {
          src: "/apps/security-visualizer-lesson.jpg",
          alt: "用图示并列展示攻击与防护的教材页面",
          cap: "教材",
        },
        {
          src: "/apps/security-visualizer-defense.jpg",
          alt: "切换防护设置的模拟操作页面",
          cap: "切换防护",
        },
        {
          src: "/apps/security-visualizer-findings.jpg",
          alt: "按 CWE 逆向查找教材的列表",
          cap: "逆向查询",
        },
      ],
    },
    {
      name: "Brutal Filter",
      href: "https://tonbiattack.github.io/brutal-filter/",
      meta: "tonbiattack.github.io/brutal-filter",
      description:
        "根据官方统计推算符合期望条件的人在日本有多少的 Web 应用。可以一边调整条件一边确认规模。",
      shots: [
        {
          src: "/apps/brutal-filter-desktop.jpg",
          alt: "Brutal Filter 页面，左右分别显示条件指定和符合人数推算",
          cap: "PC",
        },
        {
          src: "/apps/brutal-filter-mobile.jpg",
          alt: "Brutal Filter 在手机宽度下纵向排列条件和推算的页面",
          cap: "手机",
        },
      ],
    },
    {
      name: "Type Rush",
      href: "https://tonbiattack.github.io/type-rush/",
      meta: "tonbiattack.github.io/type-rush",
      description: "输入 5 道平假名短句、计算通关时间的打字游戏。记录保存在浏览器中。",
      demo: {
        src: "/demos/type-rush.mp4",
        poster: "/demos/type-rush.jpg",
        width: 960,
        height: 600,
        label: "输入题目并判定",
      },
      shots: [
        {
          src: "/apps/type-rush.jpg",
          alt: "Type Rush 开始画面，排列着选择文章长度的按钮和称号参考",
        },
      ],
    },
    {
      name: "UI Rush",
      href: "https://tonbiattack.github.io/ui-rush/",
      meta: "tonbiattack.github.io/ui-rush",
      description:
        "观看可操作的演示，从 4 个选项中选出 UI 组件名称的测验。收录 50 个术语和 10 道键盘操作题。",
      demo: {
        src: "/demos/ui-rush.mp4",
        poster: "/demos/ui-rush.jpg",
        width: 960,
        height: 600,
        label: "观看演示并回答 4 选 1",
      },
      shots: [
        {
          src: "/apps/ui-rush-home.jpg",
          alt: "UI Rush 首页，按出题范围选择测验",
          cap: "首页",
        },
        {
          src: "/apps/ui-rush-quiz-question.jpg",
          alt: "出题画面，排列着可操作的演示和 4 个回答按钮",
          cap: "出题",
        },
        {
          src: "/apps/ui-rush-quiz-answer.jpg",
          alt: "回答后显示正误和术语解释的画面",
          cap: "解释",
        },
      ],
    },
    {
      name: "Type Duel",
      href: "https://tonbiattack.github.io/type-duel/",
      meta: "tonbiattack.github.io/type-duel",
      description:
        "阅读 TypeScript 类型，瞬间判断能否赋值的短时间解谜游戏。Duel、Infer、Detective 三种模式，全部 147 题均通过编译器验证。",
      shots: [
        {
          src: "/apps/type-duel.jpg",
          alt: "Type Duel 首页，排列着 3 种模式和难度",
          cap: "首页",
        },
        {
          src: "/apps/type-duel-infer.jpg",
          alt: "Infer 模式的问题，从 4 个选项中回答类型推断结果",
          cap: "Infer",
        },
        {
          src: "/apps/type-duel-detective.jpg",
          alt: "Detective 模式的问题，选择类型错误的原因",
          cap: "Detective",
        },
        {
          src: "/apps/type-duel-advanced.jpg",
          alt: "Advanced（复合问题）画面，排列着每题限时和选项",
          cap: "Advanced",
        },
      ],
    },
    {
      name: "Query Rush",
      href: "https://tonbiattack.github.io/query-rush/",
      meta: "tonbiattack.github.io/query-rush",
      description:
        "观察筛选前后的表格，从 4 个选项中猜出是哪个 WHERE 造成这种结果的 SQL 识别游戏。每题 5 秒，可进行 60 秒计时挑战。",
      demo: {
        src: "/demos/query-rush.mp4",
        poster: "/demos/query-rush.jpg",
        width: 960,
        height: 600,
        label: "从筛选前后的表格中选择 WHERE",
      },
      shots: [
        {
          src: "/apps/query-rush.jpg",
          alt: "Query Rush 开始画面，选择出题类别和每题限时",
        },
      ],
    },
    {
      name: "Local Memo Diff",
      href: "https://tonbiattack.github.io/local-memo-diff/",
      meta: "tonbiattack.github.io/local-memo-diff",
      description:
        "完全在浏览器中运行、使用 localStorage 保存的笔记和按行 Diff 工具。输入内容不会发送到外部。",
      shots: [
        {
          src: "/apps/local-memo-diff.jpg",
          alt: "Local Memo Diff 画面，并列显示笔记列表、正文和差异三列",
        },
      ],
    },
    {
      name: "Review Rush",
      href: "https://tonbiattack.github.io/review-rush/",
      meta: "tonbiattack.github.io/review-rush",
      description:
        "阅读 GitHub 风格的差异，指出缺陷、风险和可改进点的代码审查练习网站。有练习模式和模拟考试，按严重度、误报和遗漏评分。",
      shots: [
        {
          src: "/apps/review-rush-home.jpg",
          alt: "Review Rush 问题列表画面，可按语言、难度和分类筛选问题",
          cap: "问题列表",
        },
        {
          src: "/apps/review-rush-question.jpg",
          alt: "Review Rush 练习题画面，并列显示差异、背景和需求",
          cap: "练习题",
        },
      ],
    },
    {
      name: "Rust Duel",
      href: "https://tonbiattack.github.io/rust-duel/",
      meta: "tonbiattack.github.io/rust-duel",
      description:
        "短时间内预测 Rust 编译行为的学习测验。判断短代码能否编译，若失败则判断是哪种错误，并可用日文和英文查看实际的 rustc 诊断与解释。",
      shots: [
        {
          src: "/apps/rust-duel-home.jpg",
          alt: "Rust Duel 标题画面，排列着出题条件、进度以及显示和声音设置",
          cap: "标题",
        },
        {
          src: "/apps/rust-duel-explanation.jpg",
          alt: "回答代码问题后显示正确答案、解释和 rustc 诊断的画面",
          cap: "解答与解释",
        },
      ],
    },
  ],
  apps: [
    {
      name: "Instant Mic",
      href: "https://github.com/tonbiattack/instant-mic",
      icon: "/apps/instant-mic-icon.png",
      platform: "Android · Windows",
      description:
        "把 Android 手机变成同一局域网内 Windows PC 的语音输入键盘的应用。语音和文本不会发送到外部。",
      tall: [
        {
          src: "/apps/instant-mic.jpg",
          alt: "Instant Mic 画面，排列着大麦克风按钮和操作说明",
        },
      ],
      downloads: [
        {
          label: "下载 APK",
          href: "https://github.com/tonbiattack/instant-mic/releases/download/v0.5.0/instant-mic-android.apk",
          note: "v0.5.0 · 22MB",
          primary: true,
        },
        {
          label: "Windows 版",
          href: "https://github.com/tonbiattack/instant-mic/releases/download/v0.5.0/instant-mic-windows-amd64.zip",
          note: "v0.5.0 · 3.4MB",
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/instant-mic/releases",
          note: "校验和也在这里",
        },
      ],
    },
    {
      name: "Pictobi",
      href: "https://github.com/tonbiattack/fastest-picture-viewer",
      icon: "/apps/pictobi-icon.png",
      platform: "Android · Google Play",
      description:
        "按文件夹快速浏览大量图片的 Android 图片查看器。优先保证启动、恢复和返回操作不让人等待。",
      tall: [
        {
          src: "/apps/pictobi-folders.jpg",
          alt: "显示 PictobiDemo 文件夹和 12 张图片的文件夹列表",
          cap: "文件夹",
        },
        {
          src: "/apps/pictobi-grid.jpg",
          alt: "从 001 到 012 的彩色方块排列成网格",
          cap: "网格",
        },
        {
          src: "/apps/pictobi-viewer.jpg",
          alt: "全屏显示单张图片的查看器画面",
          cap: "查看器",
        },
        {
          src: "/apps/pictobi-tags.jpg",
          alt: "按文件夹标签筛选的画面",
          cap: "标签",
        },
      ],
      downloads: [
        {
          label: "在 Google Play 获取",
          href: "https://play.google.com/store/apps/details?id=com.tonbiattack.fastestpictureviewer",
          note: "自动更新",
          primary: true,
        },
        {
          label: "下载 APK",
          href: "https://github.com/tonbiattack/fastest-picture-viewer/releases/download/v0.7.0/Pictobi-0.7.0.apk",
          note: "v0.7.0 · 4.5MB",
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/fastest-picture-viewer/releases",
          note: "旧版本",
        },
      ],
    },
    {
      name: "Muse Auto Approve",
      href: "https://github.com/tonbiattack/muse-auto-approve-android",
      icon: "/apps/muse-auto-approve-icon.png",
      platform: "Android",
      description:
        "只自动批准已允许的低风险操作的 Muse（muse.ai）非官方 Android 客户端。不会自动点击不信任对象的卡片，可以批量确认。",
      wide: {
        src: "/apps/muse-auto-approve-monitoring.jpg",
        alt: "自动批准运行状态，以及屏幕熄灭时监控停止的通知",
      },
      tall: [
        {
          src: "/apps/muse-auto-approve-android.jpg",
          alt: "询问是否允许访问 notion.so 的批准卡片，以及“仅本次”“始终允许”按钮",
          cap: "批准",
        },
        {
          src: "/apps/muse-auto-approve-pending.jpg",
          alt: "批量确认积压批准卡片的画面",
          cap: "待处理",
        },
        {
          src: "/apps/muse-auto-approve-settings.jpg",
          alt: "决定自动批准对象和排除对象的设置画面",
          cap: "设置",
        },
        {
          src: "/apps/muse-auto-approve-history.jpg",
          alt: "自动批准操作的历史记录",
          cap: "历史",
        },
      ],
      downloads: [
        {
          label: "下载 APK",
          href: "https://github.com/tonbiattack/muse-auto-approve-android/releases/download/v0.1.6/muse-auto-approve-v0.1.6.apk",
          note: "v0.1.6 · 1.5MB",
          primary: true,
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/muse-auto-approve-android/releases",
          note: "旧版本",
        },
      ],
    },
    {
      name: "Device Warden",
      href: "https://github.com/tonbiattack/device-warden",
      icon: "/apps/device-warden-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "协调人类和多个 AI 代理不争抢 Android 设备的托盘常驻租约管理工具。可以一眼看出谁占用了哪台设备。",
      wide: {
        src: "/apps/device-warden.jpg",
        alt: "Device Warden 列表画面，排列着设备、ADB 连接状态、可用性和占用者",
      },
      tall: [],
      downloads: [
        {
          label: "在 Microsoft Store 获取",
          href: "https://apps.microsoft.com/detail/9P1HSTHZX5KH",
          note: "自动更新",
          primary: true,
        },
        {
          label: "下载 EXE",
          href: "https://github.com/tonbiattack/device-warden/releases/download/v0.2.0/DeviceWarden.exe",
          note: "v0.2.0 · 22MB",
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/device-warden/releases",
          note: "SHA256SUMS 也在这里",
        },
      ],
    },
    {
      name: "ZipSweep",
      href: "https://github.com/tonbiattack/archive-extract-cleaner",
      icon: "/apps/zipsweep-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "将 ZIP、7z、RAR 与解压后的文件夹进行 SHA-256 校验，只把内容完全一致的文件夹列为可移入回收站的候选的桌面应用。若有不确定因素，则两者都保留。",
      wide: {
        src: "/apps/zipsweep.jpg",
        alt: "ZipSweep 扫描结果，排列着判定、名称、压缩包、解压文件夹和大小",
      },
      tall: [],
      downloads: [
        {
          label: "在 Microsoft Store 获取",
          href: "https://apps.microsoft.com/detail/9P1CF06QFZG6",
          note: "自动更新",
          primary: true,
        },
        {
          label: "下载 EXE",
          href: "https://github.com/tonbiattack/archive-extract-cleaner/releases/download/v0.1.0/archive-extract-cleaner.exe",
          note: "v0.1.0 · 12MB",
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/archive-extract-cleaner/releases",
          note: "旧版本",
        },
      ],
    },
    {
      name: "ZipScope",
      href: "https://github.com/tonbiattack/zip-scope",
      icon: "/apps/zip-scope-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "无需解压 ZIP、CBZ，就能像浏览已解压文件夹一样查看图片的查看器。只读取中央目录，仅流式解压需要的图片。",
      wide: {
        src: "/apps/zip-scope.jpg",
        alt: "ZipScope 查看器画面，显示 ZIP 内的一张图片，顶部有翻页和缩放",
      },
      tall: [],
      downloads: [
        {
          label: "在 Microsoft Store 获取",
          href: "https://apps.microsoft.com/detail/9PKL9QQXB65R",
          note: "自动更新",
          primary: true,
        },
        {
          label: "下载 ZIP",
          href: "https://github.com/tonbiattack/zip-scope/releases/download/v0.2.0/ZipScope-0.2.0-windows-amd64.zip",
          note: "v0.2.0 · 8.9MB",
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/zip-scope/releases",
          note: "旧版本",
        },
      ],
    },
    {
      name: "Soundcore Switch",
      href: "https://github.com/tonbiattack/soundcore-switch",
      icon: "/apps/soundcore-switch-icon.png",
      platform: "Android · Windows",
      description:
        "无需打开官方应用即可确认和切换 Soundcore 耳机多点连接目标的应用程序。在真机上解析并实现了机型专用的 RFCOMM 协议。",
      downloads: [
        {
          label: "下载 APK",
          href: "https://github.com/tonbiattack/soundcore-switch/releases/download/v0.1.2/app-debug.apk",
          note: "v0.1.2 · 12MB",
          primary: true,
        },
        {
          label: "Windows 版",
          href: "https://github.com/tonbiattack/soundcore-switch/releases/download/v0.1.2/SoundcoreSwitch-1.0.0.msi",
          note: "v0.1.2 · 60MB",
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/soundcore-switch/releases",
          note: "旧版本",
        },
      ],
    },
    {
      name: "Game Audio Manager",
      href: "https://github.com/tonbiattack/game-audio-manager",
      icon: "/apps/game-audio-manager-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "按应用或游戏切换音频输出设备和静音的常驻应用。已注册的应用在托盘常驻期间会自动保持输出设备，设置使用 Windows 音频策略 API，无需额外工具。",
      wide: {
        src: "/apps/game-audio-manager-list.jpg",
        alt: "Game Audio Manager 列表，排列着已注册应用、输出设备和静音状态",
      },
      tall: [],
      downloads: [
        {
          label: "在 Microsoft Store 获取",
          href: "https://apps.microsoft.com/detail/9msz7691jxvm",
          note: "自动更新",
          primary: true,
        },
        {
          label: "下载 ZIP",
          href: "https://github.com/tonbiattack/game-audio-manager/releases/download/v2.0.0/game-audio-manager-2.0.0-win-x64.zip",
          note: "v2.0.0 · 73MB",
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/game-audio-manager/releases",
          note: "旧版本",
        },
      ],
    },
    {
      name: "Commit Village",
      href: "https://github.com/tonbiattack/commit-village",
      icon: "/apps/commit-village-icon.png",
      platform: "Windows",
      description:
        "把 GitHub 的提交、PR、Issue 和发布变成金币，在桌面底部的村庄里增加房屋、风车和喷泉的常驻应用。因为是细长条，不会妨碍工作。",
      wide: {
        src: "/apps/commit-village.jpg",
        alt: "Commit Village 像素艺术村庄条",
      },
      tall: [],
      downloads: [
        {
          label: "下载安装程序",
          href: "https://github.com/tonbiattack/commit-village/releases/download/v0.1.0/Commit.Village_0.1.0_x64-setup.exe",
          note: "v0.1.0 · 1.8MB",
          primary: true,
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/commit-village/releases",
          note: "旧版本",
        },
      ],
    },
    {
      name: "Nightshift",
      href: "https://github.com/tonbiattack/nightshift",
      icon: "/apps/nightshift-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "让长时间运行的 AI 智能体或批处理任务继续工作，同时让显示器在 10 秒后关闭、早上恢复原电源设置的 Windows 托盘应用。夜间模式下操作时保持亮屏，停止输入后再次熄屏。",
      tall: [],
      downloads: [
        {
          label: "在 Microsoft Store 获取",
          href: "https://apps.microsoft.com/detail/9P51M2L3ZBR0",
          note: "自动更新",
          primary: true,
        },
        {
          label: "下载 ZIP",
          href: "https://github.com/tonbiattack/nightshift/releases/download/v0.1.0/nightshift-win-x64.zip",
          note: "v0.1.0 · 80.4MB",
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/nightshift/releases",
          note: "旧版本",
        },
      ],
    },
  ],
  extensions: [
    {
      name: "Arrow Button Mapper",
      href: "https://chromewebstore.google.com/detail/ejnlggdofblmjagoeijifpjggmgjcibj",
      icon: "/apps/arrow-button-mapper-icon.png",
      meta: "Chrome 网上应用店",
      description:
        "让网页上的链接和按钮可以用键盘左右方向键遍历的 Chrome 扩展。可以按网站注册操作对象。",
      shots: [
        {
          src: "/apps/arrow-button-mapper.jpg",
          alt: "扩展弹窗，排列着启用复选框和记录操作的按钮",
          cap: "弹窗",
        },
        {
          src: "/apps/arrow-button-mapper-1.jpg",
          alt: "用左右方向键在链接间移动的样子",
          cap: "页面上",
        },
      ],
    },
    {
      name: "GitHub Bulk Cloner",
      href: "https://chromewebstore.google.com/detail/gnahjocpcgihifhdgoabhednldpcdpgg",
      icon: "/apps/github-bulk-cloner-icon.png",
      meta: "Chrome 网上应用店",
      description:
        "在 GitHub 仓库列表中勾选想要的仓库，即可当场用 git clone 到指定的 Windows 文件夹的扩展。通过 Go 编写的原生主机运行。",
      shots: [
        {
          src: "/apps/github-bulk-cloner.jpg",
          alt: "仓库列表，排列着复选框和 clone 按钮",
          cap: "列表",
        },
        {
          src: "/apps/github-bulk-cloner-list.jpg",
          alt: "批量选择要 clone 的仓库的画面",
          cap: "选择",
        },
        {
          src: "/apps/github-bulk-cloner-done.jpg",
          alt: "clone 完成后的结果列表",
          cap: "完成",
        },
      ],
    },
    {
      name: "GitHub Repo Sorter",
      href: "https://chromewebstore.google.com/detail/kdfckoloaojcpjpabbcjlbiekiafdmom",
      icon: "/apps/github-repo-sorter-icon.png",
      meta: "Chrome 网上应用店",
      description:
        "在 GitHub 个人资料页面按“最近活动”排序仓库列表的扩展。把创建、fork 和 push 视为同一种活动。",
      shots: [
        {
          src: "/apps/github-repo-sorter-after.jpg",
          alt: "按最近活动排序的 GitHub 个人资料页面",
        },
      ],
    },
    {
      name: "Web State Inspector",
      href: "https://github.com/tonbiattack/web-state-inspector",
      icon: "/apps/web-state-inspector-icon.png",
      meta: "Chrome DevTools 扩展",
      description:
        "把操作、状态变更、通信和异常汇总到 Timeline，并以可交给 AI 的形式导出的 Chrome DevTools 扩展。收集的内容不会发送到外部。",
      shots: [
        {
          src: "/apps/web-state-inspector-1.jpg",
          alt: "按时间顺序排列操作、状态变更和通信的 Timeline",
          cap: "Timeline",
        },
        {
          src: "/apps/web-state-inspector-2.jpg",
          alt: "记录事件的详细信息",
          cap: "事件",
        },
      ],
    },
  ],
  oss: [
    {
      name: "dsh-whisper-voice",
      href: "https://github.com/tonbiattack/dsh-whisper-voice",
      meta: "DeepSeek Harness 插件 · MIT",
      description:
        "保留 DeepSeek Harness 标准麦克风 UI，把语音识别替换为本地 Whisper large-v3-turbo 的插件。附带用于改善日英混合技术术语识别的提示词，不需要外部语音识别 API 或 API 密钥。PC 上的识别在本地处理，从远程 Web UI 使用时录音会发送到 DSH 主机。",
    },
    {
      name: "dsh-workspace-project-labels",
      href: "https://github.com/tonbiattack/dsh-workspace-project-labels",
      meta: "DeepSeek Harness 插件 · MIT",
      description:
        "在 DeepSeek Harness 的 Web GUI 中，用彩色标签显示每个会话项目名称的插件。即使侧边栏是一条长列表，也能知道哪项工作属于哪个项目。",
      shots: [
        {
          src: "/apps/dsh-labels-sidebar.jpg",
          alt: "会话列表每一行都排列着项目名称标签的侧边栏",
          cap: "会话列表",
        },
        {
          src: "/apps/dsh-labels-search.jpg",
          alt: "按工作区名称筛选会话的搜索结果",
          cap: "筛选",
        },
      ],
    },
    {
      name: "github-fork-issue",
      href: "https://github.com/tonbiattack/github-fork-issue",
      meta: "Chrome 扩展 · MIT",
      description:
        "把 GitHub 仓库连同所有分支一起 fork，启用 Issues，并一键 clone 到保存的文件夹的 Chrome 扩展。通过原生消息调用 git。",
      shots: [
        {
          src: "/apps/github-fork-issue-1.jpg",
          alt: "从弹窗执行 fork 和 clone 的画面",
          cap: "执行",
        },
        {
          src: "/apps/github-fork-issue-2.jpg",
          alt: "clone 后的仓库结果列表",
          cap: "结果",
        },
        {
          src: "/apps/github-fork-issue-3.jpg",
          alt: "启用 Issues 的仓库设置画面",
          cap: "设置",
        },
      ],
    },
    {
      name: "multi-drive-copy",
      href: "https://github.com/tonbiattack/multi-drive-copy",
      icon: "/apps/driveflow-icon.png",
      meta: "Rust · Windows · Microsoft Store",
      description:
        "把选中的文件批量复制到多个驱动器的相同相对路径，只有所有驱动器 SHA-256 一致的源文件才能移入回收站的 Windows 工具。",
      shots: [
        {
          src: "/apps/multi-drive-copy-settings.jpg",
          alt: "指定目标驱动器和相对路径的设置画面",
          cap: "设置",
        },
        {
          src: "/apps/multi-drive-copy-result.jpg",
          alt: "各驱动器的复制结果和校验结果列表",
          cap: "结果",
        },
      ],
      downloads: [
        {
          label: "在 Microsoft Store 获取",
          href: "https://apps.microsoft.com/detail/9mtxt2dwfqss",
          note: "自动更新",
          primary: true,
        },
        {
          label: "下载 EXE",
          href: "https://github.com/tonbiattack/multi-drive-copy/releases/download/v2.8.0/mdcw.exe",
          note: "v2.8.0 · 4.3MB",
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/multi-drive-copy/releases",
          note: "旧版本",
        },
      ],
    },
    {
      name: "garmin-media-sync",
      href: "https://github.com/tonbiattack/garmin-media-sync",
      icon: "/apps/garmin-media-sync-icon.png",
      meta: "C# · Windows · MIT",
      description:
        "面向 Garmin Forerunner 165 Music 的 Windows 媒体管理应用。通过 USB 传输和删除设备上的音频文件，并按剧集顺序整理播客。",
      downloads: [
        {
          label: "下载 ZIP",
          href: "https://github.com/tonbiattack/garmin-media-sync/releases/download/v0.1.0/GarminMediaSync-v0.1.0-win-x64.zip",
          note: "v0.1.0 · 63MB",
          primary: true,
        },
        {
          label: "发布列表",
          href: "https://github.com/tonbiattack/garmin-media-sync/releases",
          note: "旧版本",
        },
      ],
    },
    {
      name: "sanwa-keypad-configurator",
      href: "https://github.com/tonbiattack/sanwa-keypad-configurator",
      icon: "/apps/sanwa-icon.png",
      meta: "Go · Windows",
      description:
        "面向 SANWA 带数字小键盘的键盘，读写按键映射的 Windows 应用。无需安装厂商软件即可更改设置。",
    },
    {
      name: "agent-config-sync",
      href: "https://github.com/tonbiattack/agent-config-sync",
      meta: "PowerShell · Windows",
      description:
        "把 Codex、Claude Code、Cursor 等多个 AI 编码工具的配置文件，从一处正本同步到各工具的脚本。",
    },
    {
      name: "dsh-agent-bridge",
      href: "https://github.com/tonbiattack/dsh-agent-bridge",
      meta: "TypeScript · MIT",
      description: "用于从外部编辑器或 CI 操作 DeepSeek Harness 会话的桥接工具。",
    },
    {
      name: "link-watcher",
      href: "https://github.com/tonbiattack/link-watcher",
      meta: "Python · GitHub Actions · MIT",
      description:
        "定期获取网页链接，只把新增链接通知到 LINE 的工具。可在 GitHub Actions 定时运行，也可作为 CLI 运行。",
    },
    {
      name: "recursive-unzip",
      href: "https://github.com/tonbiattack/recursive-unzip",
      meta: "Go · CLI",
      description:
        "把在 Explorer 中选择的 ZIP 递归解压直到其中不再有 ZIP 的 Go CLI。默认不删除原始 ZIP。",
    },
  ],
  contributions: [
    {
      name: "python-garminconnect",
      href: "https://github.com/cyberjunky/python-garminconnect/pull/535",
      meta: "cyberjunky/python-garminconnect · 已合并",
      description:
        "修复了 Garmin 自适应计划（Garmin Coach）训练无法通过该库获取的问题。新增了从 GraphQL 日程摘要中提取 Coach 训练的方法，以及按 UUID 获取 Coach 训练详情的方法。",
    },
    {
      name: "dsh-mobile",
      href: "https://github.com/saya-ch/dsh-mobile/issues/535",
      meta: "saya-ch/dsh-mobile · Issue #535 原因调查",
      description:
        "对比 PC、移动端专用界面和 stock 界面三种画面，调查 ACP 会话未在移动端显示的问题。原因是 DSH 的工作区分组折叠以及 ACP 会话未关联工作区，而非 dsh-mobile 的同步问题。维护者已独立确认，并将报告者列入致谢。",
    },
    {
      name: "dsh-auto-continue",
      href: "https://github.com/HsiangNianian/dsh-auto-continue/pull/98",
      meta: "HsiangNianian/dsh-auto-continue · 已合并",
      description:
        "修复了自走循环忽略模型完成报告而继续运行的问题。添加了停止条件判定，涉及 20 个文件、约 470 行改动。",
    },
    {
      name: "dsh-mobile",
      href: "https://github.com/saya-ch/dsh-mobile/pull/477",
      meta: "saya-ch/dsh-mobile · 已合并",
      description:
        "在拥有 1,000 以上星标的 DSH 移动连接插件中，整理了插件、Android 应用和 Windows 客户端的日语 UI 文案。",
    },
    {
      name: "muse-auto-approve",
      href: "https://github.com/homieyangg/muse-auto-approve/pull/7",
      meta: "homieyangg/muse-auto-approve · 已合并",
      description:
        "为自动批准 Muse 批准卡片的 Chrome 扩展添加了日语 UI 和批准卡片支持。涉及 19 个文件、约 950 行改动。",
    },
    {
      name: "TokenTracker",
      href: "https://github.com/xiufengsun/TokenTracker/pull/1308",
      meta: "xiufengsun/TokenTracker · 已合并",
      description:
        "在追踪 AI 编码工具使用量的 TokenTracker 仪表板中，添加了 Command Code 的月度额度使用情况。使用与官方 CLI 相同的计算方法，显示使用量和重置时间。",
    },
    {
      name: "TokenTracker",
      href: "https://github.com/xiufengsun/TokenTracker/pull/1307",
      meta: "xiufengsun/TokenTracker · 已合并",
      description:
        "在 TokenTracker 的 Limits 画面中，添加了 OpenKodo 的滚动 5 小时、7 天和月度额度使用情况。包括 API 密钥解析顺序、美元显示和 macOS 应用端显示，涉及 31 个文件、约 1,400 行改动。",
    },
  ],
  writing: [
    { label: "Zenn", href: "https://zenn.dev/tonbi_attack" },
    { label: "Qiita", href: "https://qiita.com/tonbi_attack" },
    {
      label: "GitHub 仓库",
      href: "https://github.com/tonbiattack?tab=repositories",
    },
  ],
  stack: [
    {
      label: "语言",
      items: ["TypeScript", "JavaScript", "Go", "Python", "Java", "Rust", "C#", "Kotlin"],
    },
    {
      label: "前端",
      items: ["React", "Next.js", "Astro", "Vite", "Tailwind CSS"],
    },
    {
      label: "桌面与移动端",
      items: ["Tauri", "Wails", "Android（Jetpack Compose）", "WPF", "WinForms"],
    },
    {
      label: "工具与基础设施",
      items: [
        "SQLite",
        "GitHub Actions",
        "GitHub Pages",
        "Chrome 扩展（Manifest V3）",
        "DSH 插件与 MCP",
      ],
    },
  ],
  contact: {
    email: "teni213638395636@gmail.com",
    note: "工作咨询发邮件最快。2 个工作日内回复。",
  },
};
