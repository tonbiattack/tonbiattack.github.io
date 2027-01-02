import type { HomeContent } from "./types";

export const en: HomeContent = {
  switches: [
    { lang: "ja", htmlLang: "ja", label: "日本語", href: "/" },
    { lang: "zh", htmlLang: "zh-CN", label: "中文", href: "/zh/" },
  ],
  demoLabels: {
    play: "Play demo",
    pause: "Pause demo",
    playShort: "Play",
    pauseShort: "Pause",
    duration: (seconds) => ` (${seconds}s)`,
  },
  skipLink: "Skip to content",
  navLabel: "Contact and links",
  contactNav: "Contact",
  lead: "A one-page list of the sites, apps, and open-source tools I build and publish. Apps can be downloaded directly from here.",
  sitesTitle: "Sites",
  testsTitle: "by Tests",
  testsDesc:
    "Executable documentation that pairs language quirks with runnable tests. Every test can be run as-is from the repository.",
  appsTitle: "Apps",
  extensionsTitle: "Chrome extensions",
  ossTitle: "OSS & developer tools",
  ossDesc:
    "From small everyday tools to extensions for AI agents, the source code is open for everything listed here.",
  contributionsTitle: "Open-source contributions",
  contributionsDesc:
    "Changes merged into other people's repositories, including bug investigations reported in issues and confirmed by maintainers. Most recently I have been sending bug fixes and Japanese UI improvements to plugins around DeepSeek Harness.",
  contributionsGraphAlt:
    "Graph of added and removed lines from merged pull requests, grouped by repository",
  contributionsFoot: [
    { text: "I have also submitted pull requests to " },
    {
      link: {
        href: "https://github.com/geguanming/dsh-office-plugin/pull/3",
        label: "dsh-office-plugin",
      },
    },
    { text: ", " },
    {
      link: {
        href: "https://github.com/barcia/garmin-mcp/pulls?q=is%3Apr+author%3Atonbiattack",
        label: "barcia/garmin-mcp",
      },
    },
    { text: ", " },
    {
      link: {
        href: "https://github.com/Jensen-Yao/dsh-model-palette/pull/14",
        label: "Jensen-Yao/dsh-model-palette",
      },
    },
    { text: ", and " },
    {
      link: {
        href: "https://github.com/shellgei/shellgei160/pull/82",
        label: "shellgei/shellgei160",
      },
    },
    { text: ", and " },
    {
      link: {
        href: "https://github.com/xiufengsun/TokenTracker/pulls?q=is%3Apr+author%3Atonbiattack",
        label: "xiufengsun/TokenTracker",
      },
    },
    { text: " and " },
    {
      link: {
        href: "https://github.com/Ling0727-ai/dsh-plugin-rtk-hooks/pull/1",
        label: "Ling0727-ai/dsh-plugin-rtk-hooks",
      },
    },
    { text: " and " },
    {
      link: {
        href: "https://github.com/jackwener/OpenCLI/pull/3168",
        label: "jackwener/OpenCLI",
      },
    },
    { text: " (awaiting review). " },
    {
      link: {
        href: "https://github.com/search?q=author%3Atonbiattack+is%3Apr+is%3Amerged&type=pullrequests",
        label: "See all merged pull requests on GitHub",
      },
    },
    { text: ". My profile at " },
    { link: { href: "https://github.com/tonbiattack", label: "github.com/tonbiattack" } },
    { text: " also charts the lines added and removed by my merged PRs." },
  ],
  stackTitle: "Tech stack",
  stackDesc: "The main technologies behind the sites and apps listed here.",
  contactTitle: "Work inquiries",
  contactDesc:
    "I'm available for contract work and full-time opportunities. I mostly work in TypeScript, Go, and Java, spanning UI, BFF, and backend development — from design through implementation and testing, including AI-first development environments.",
  writingTitle: "Writing",
  footerContactLabel: "Work inquiries:",
  footerContactLink: "Email",
  footerContactAfter: "",
  footerSourceLabel: "Source code:",
  footerSourceLink: "MIT License",
  footerSourceAfter: "",
  errorTitle: "The page could not be displayed",
  errorBody: "An error occurred while loading. Please reload the page.",
  errorReload: "Reload",
  byTests: [
    {
      label: "Go",
      href: "https://tonbiattack.github.io/go-by-tests/",
      shot: {
        src: "/apps/go-by-tests.jpg",
        alt: "Go by Tests home with a lesson index on the left and the heading “Observe how Go behaves, through tests.” on the right",
      },
    },
    {
      label: "Python",
      href: "https://tonbiattack.github.io/python-by-tests/",
      shot: {
        src: "/apps/python-by-tests.jpg",
        alt: "Python by Tests home with observation topics on the left and the heading “Observe how Python behaves, through tests.” on the right",
      },
    },
    {
      label: "Java",
      href: "https://tonbiattack.github.io/java-by-tests/",
      shot: {
        src: "/apps/java-by-tests.jpg",
        alt: "Java by Tests home with observation topics on the left and the heading “Observe how Java behaves, through tests.” on the right",
      },
    },
    {
      label: "TypeScript",
      href: "https://tonbiattack.github.io/typescript-by-tests/",
      shot: {
        src: "/apps/typescript-by-tests.jpg",
        alt: "TypeScript by Tests home with observation topics on the left and the heading “Observe how TypeScript behaves, through tests.” on the right",
      },
    },
  ],
  sites: [
    {
      name: "Algo Atlas",
      href: "https://tonbiattack.github.io/algo-patterns/",
      meta: "tonbiattack.github.io/algo-patterns",
      description:
        "A learning site that walks through algorithm patterns step by step — input, compare, update, output. Each execution trace replays in sync with the code, and everything runs in the browser with no login required.",
      shots: [
        {
          src: "/apps/algo-patterns-home.jpg",
          alt: "Algo Atlas home with pattern traces and lesson counts",
          cap: "Home",
        },
        {
          src: "/apps/algo-patterns-lesson.jpg",
          alt: "A lesson page showing each Dijkstra relaxation step as a diagram",
          cap: "Lesson",
        },
        {
          src: "/apps/algo-patterns-quiz.jpg",
          alt: "A quiz asking which pattern fits the problem",
          cap: "Quiz",
        },
      ],
    },
    {
      name: "Security Visualizer",
      href: "https://tonbiattack.github.io/security-visualizer/",
      meta: "tonbiattack.github.io/security-visualizer",
      description:
        "A learning site for how web security works, through diagrams and hands-on simulations. You can switch between vulnerable and protected states under the same conditions, with 21 lessons and 23 CWE-indexed lookups.",
      demo: {
        src: "/demos/security-visualizer.mp4",
        poster: "/demos/security-visualizer.jpg",
        width: 960,
        height: 600,
        label: "Trying an XSS input and watching the output change",
      },
      shots: [
        {
          src: "/apps/security-visualizer-home.jpg",
          alt: "Security Visualizer home with lesson search and categories",
          cap: "Home",
        },
        {
          src: "/apps/security-visualizer-lesson.jpg",
          alt: "A lesson page comparing attack and defense side by side",
          cap: "Lesson",
        },
        {
          src: "/apps/security-visualizer-defense.jpg",
          alt: "A simulation screen switching defense settings",
          cap: "Toggling protections",
        },
        {
          src: "/apps/security-visualizer-findings.jpg",
          alt: "A list for finding lessons by CWE",
          cap: "CWE lookup",
        },
      ],
    },
    {
      name: "Brutal Filter",
      href: "https://tonbiattack.github.io/brutal-filter/",
      meta: "tonbiattack.github.io/brutal-filter",
      description:
        "A web app that estimates how many people in Japan match your preferences using public statistics. Adjust the conditions to check the scale yourself.",
      shots: [
        {
          src: "/apps/brutal-filter-desktop.jpg",
          alt: "Brutal Filter with conditions and estimated headcount side by side",
          cap: "Desktop",
        },
        {
          src: "/apps/brutal-filter-mobile.jpg",
          alt: "Brutal Filter on a phone width with conditions and estimate stacked",
          cap: "Phone",
        },
      ],
    },
    {
      name: "Type Rush",
      href: "https://tonbiattack.github.io/type-rush/",
      meta: "tonbiattack.github.io/type-rush",
      description:
        "A typing game: type five short hiragana prompts and race the clock. Your records are saved in the browser.",
      demo: {
        src: "/demos/type-rush.mp4",
        poster: "/demos/type-rush.jpg",
        width: 960,
        height: 600,
        label: "Typing a prompt through to judging",
      },
      shots: [
        {
          src: "/apps/type-rush.jpg",
          alt: "Type Rush start screen with text-length buttons and title milestones",
        },
      ],
    },
    {
      name: "UI Rush",
      href: "https://tonbiattack.github.io/ui-rush/",
      meta: "tonbiattack.github.io/ui-rush",
      description:
        "A quiz where you watch an interactive demo and pick the UI component's name from four choices. 50 terms and 10 keyboard-operation questions.",
      demo: {
        src: "/demos/ui-rush.mp4",
        poster: "/demos/ui-rush.jpg",
        width: 960,
        height: 600,
        label: "Watching a demo and answering a multiple-choice question",
      },
      shots: [
        {
          src: "/apps/ui-rush-home.jpg",
          alt: "UI Rush home with quiz ranges to choose from",
          cap: "Home",
        },
        {
          src: "/apps/ui-rush-quiz-question.jpg",
          alt: "Question screen pairing an interactive demo with four answers",
          cap: "Question",
        },
        {
          src: "/apps/ui-rush-quiz-answer.jpg",
          alt: "Answer screen showing right or wrong and the term explanation",
          cap: "Explanation",
        },
      ],
    },
    {
      name: "Type Duel",
      href: "https://tonbiattack.github.io/type-duel/",
      meta: "tonbiattack.github.io/type-duel",
      description:
        "A quick puzzle game: read a TypeScript type and decide on sight whether a value is assignable. Three modes — Duel, Infer, Detective — 147 questions, all checked by the compiler.",
      shots: [
        {
          src: "/apps/type-duel.jpg",
          alt: "Type Duel home with three modes and difficulties",
          cap: "Home",
        },
        {
          src: "/apps/type-duel-infer.jpg",
          alt: "An Infer-mode question asking for the inferred type from four choices",
          cap: "Infer",
        },
        {
          src: "/apps/type-duel-detective.jpg",
          alt: "A Detective-mode question asking for the cause of a type error",
          cap: "Detective",
        },
        {
          src: "/apps/type-duel-advanced.jpg",
          alt: "Advanced (compound) screen with a per-question time limit and choices",
          cap: "Advanced",
        },
      ],
    },
    {
      name: "Query Rush",
      href: "https://tonbiattack.github.io/query-rush/",
      meta: "tonbiattack.github.io/query-rush",
      description:
        "A SQL-guessing game: see tables before and after filtering and pick which WHERE clause produced the result. Five seconds per question, 60-second time attack.",
      demo: {
        src: "/demos/query-rush.mp4",
        poster: "/demos/query-rush.jpg",
        width: 960,
        height: 600,
        label: "Picking the WHERE clause from tables before and after filtering",
      },
      shots: [
        {
          src: "/apps/query-rush.jpg",
          alt: "Query Rush start screen with question categories and per-question time limit",
        },
      ],
    },
    {
      name: "Local Memo Diff",
      href: "https://tonbiattack.github.io/local-memo-diff/",
      meta: "tonbiattack.github.io/local-memo-diff",
      description:
        "A notes and line-by-line diff tool that runs entirely in the browser and saves to localStorage. Nothing you type leaves your device.",
      shots: [
        {
          src: "/apps/local-memo-diff.jpg",
          alt: "Local Memo Diff with three panes: note list, body, and diff",
        },
      ],
    },
    {
      name: "Review Rush",
      href: "https://tonbiattack.github.io/review-rush/",
      meta: "tonbiattack.github.io/review-rush",
      description:
        "A code-review practice site: read GitHub-style diffs and point out bugs, risks, and improvements. Practice mode and a mock exam, scored on severity, false positives, and missed findings.",
      shots: [
        {
          src: "/apps/review-rush-home.jpg",
          alt: "Review Rush problem list filtered by language, difficulty, and category",
          cap: "Problems",
        },
        {
          src: "/apps/review-rush-question.jpg",
          alt: "Review Rush practice question with the diff, its background, and requirements",
          cap: "Practice question",
        },
      ],
    },
    {
      name: "Rust Duel",
      href: "https://tonbiattack.github.io/rust-duel/",
      meta: "tonbiattack.github.io/rust-duel",
      description:
        "A quick quiz on Rust's compile behavior. Decide whether a short program compiles or which error it fails with, then see the real rustc diagnostic and explanation in Japanese and English.",
      shots: [
        {
          src: "/apps/rust-duel-home.jpg",
          alt: "Rust Duel title screen with question settings, progress, and display and sound options",
          cap: "Title",
        },
        {
          src: "/apps/rust-duel-explanation.jpg",
          alt: "Code question after answering, showing the answer, explanation, and rustc diagnostic",
          cap: "Answer & explanation",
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
        "Turns an Android phone into an audio-input keyboard for a Windows PC on the same LAN. Audio and text are never sent off-device.",
      tall: [
        {
          src: "/apps/instant-mic.jpg",
          alt: "Instant Mic screen with a large microphone button and instructions",
        },
      ],
      downloads: [
        {
          label: "Download APK",
          href: "https://github.com/tonbiattack/instant-mic/releases/download/v0.5.0/instant-mic-android.apk",
          note: "v0.5.0 · 22 MB",
          primary: true,
        },
        {
          label: "Windows build",
          href: "https://github.com/tonbiattack/instant-mic/releases/download/v0.5.0/instant-mic-windows-amd64.zip",
          note: "v0.5.0 · 3.4 MB",
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/instant-mic/releases",
          note: "checksums too",
        },
      ],
    },
    {
      name: "Pictobi",
      href: "https://github.com/tonbiattack/fastest-picture-viewer",
      icon: "/apps/pictobi-icon.png",
      platform: "Android · Google Play",
      description:
        "A fast image viewer for Android built around browsing large collections folder by folder. It prioritizes never making you wait on launch, return, or back navigation.",
      tall: [
        {
          src: "/apps/pictobi-folders.jpg",
          alt: "Folder list showing PictobiDemo and 12 images",
          cap: "Folders",
        },
        {
          src: "/apps/pictobi-grid.jpg",
          alt: "Grid view of colour tiles numbered 001 to 012",
          cap: "Grid",
        },
        {
          src: "/apps/pictobi-viewer.jpg",
          alt: "Full-screen viewer showing a single image",
          cap: "Viewer",
        },
        {
          src: "/apps/pictobi-tags.jpg",
          alt: "Filtering folders by their tags",
          cap: "Tags",
        },
      ],
      downloads: [
        {
          label: "Get it on Google Play",
          href: "https://play.google.com/store/apps/details?id=com.tonbiattack.fastestpictureviewer",
          note: "Auto-updates",
          primary: true,
        },
        {
          label: "Download APK",
          href: "https://github.com/tonbiattack/fastest-picture-viewer/releases/download/v0.7.0/Pictobi-0.7.0.apk",
          note: "v0.7.0 · 4.5 MB",
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/fastest-picture-viewer/releases",
          note: "Older versions",
        },
      ],
    },
    {
      name: "Muse Auto Approve",
      href: "https://github.com/tonbiattack/muse-auto-approve-android",
      icon: "/apps/muse-auto-approve-icon.png",
      platform: "Android",
      description:
        "An unofficial Android client that auto-approves only low-risk approval cards you have allowed in Muse (muse.ai). Cards from untrusted parties are never pressed automatically; you can review them in a batch instead.",
      wide: {
        src: "/apps/muse-auto-approve-monitoring.jpg",
        alt: "Auto-approve status and a notification that monitoring had stopped while the screen was off",
      },
      tall: [
        {
          src: "/apps/muse-auto-approve-android.jpg",
          alt: "Approval card asking whether to allow access to notion.so, with Once and Always allow buttons",
          cap: "Approval",
        },
        {
          src: "/apps/muse-auto-approve-pending.jpg",
          alt: "Screen for reviewing accumulated approval cards in a batch",
          cap: "Pending",
        },
        {
          src: "/apps/muse-auto-approve-settings.jpg",
          alt: "Settings screen for choosing what to auto-approve and exclude",
          cap: "Settings",
        },
        {
          src: "/apps/muse-auto-approve-history.jpg",
          alt: "History of auto-approved actions",
          cap: "History",
        },
      ],
      downloads: [
        {
          label: "Download APK",
          href: "https://github.com/tonbiattack/muse-auto-approve-android/releases/download/v0.1.6/muse-auto-approve-v0.1.6.apk",
          note: "v0.1.6 · 1.5 MB",
          primary: true,
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/muse-auto-approve-android/releases",
          note: "Older versions",
        },
      ],
    },
    {
      name: "Device Warden",
      href: "https://github.com/tonbiattack/device-warden",
      icon: "/apps/device-warden-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "A tray-resident lease manager that keeps humans and multiple AI agents from competing over Android devices. At a glance it shows who holds which device.",
      wide: {
        src: "/apps/device-warden.jpg",
        alt: "Device Warden list with devices, ADB connection state, availability, and holder",
      },
      tall: [],
      downloads: [
        {
          label: "Get it on Microsoft Store",
          href: "https://apps.microsoft.com/detail/9P1HSTHZX5KH",
          note: "Auto-updates",
          primary: true,
        },
        {
          label: "Download EXE",
          href: "https://github.com/tonbiattack/device-warden/releases/download/v0.2.0/DeviceWarden.exe",
          note: "v0.2.0 · 22 MB",
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/device-warden/releases",
          note: "SHA256SUMS included",
        },
      ],
    },
    {
      name: "ZipSweep",
      href: "https://github.com/tonbiattack/archive-extract-cleaner",
      icon: "/apps/zipsweep-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "A desktop app that checks ZIP, 7z, and RAR archives against their extracted folders down to SHA-256, and only marks folders whose contents fully match as candidates for the Recycle Bin. If anything is ambiguous, both are kept.",
      wide: {
        src: "/apps/zipsweep.jpg",
        alt: "ZipSweep scan results listing verdict, name, archive, extracted folder, and size",
      },
      tall: [],
      downloads: [
        {
          label: "Get it on Microsoft Store",
          href: "https://apps.microsoft.com/detail/9P1CF06QFZG6",
          note: "Auto-updates",
          primary: true,
        },
        {
          label: "Download EXE",
          href: "https://github.com/tonbiattack/archive-extract-cleaner/releases/download/v0.1.0/archive-extract-cleaner.exe",
          note: "v0.1.0 · 12 MB",
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/archive-extract-cleaner/releases",
          note: "Older versions",
        },
      ],
    },
    {
      name: "ZipScope",
      href: "https://github.com/tonbiattack/zip-scope",
      icon: "/apps/zip-scope-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "A viewer for browsing images in ZIP and CBZ files as if they were extracted folders. It reads only the central directory and streams just the images it needs.",
      wide: {
        src: "/apps/zip-scope.jpg",
        alt: "ZipScope viewer showing one image from a ZIP with page navigation and zoom on top",
      },
      tall: [],
      downloads: [
        {
          label: "Get it on Microsoft Store",
          href: "https://apps.microsoft.com/detail/9PKL9QQXB65R",
          note: "Auto-updates",
          primary: true,
        },
        {
          label: "Download ZIP",
          href: "https://github.com/tonbiattack/zip-scope/releases/download/v0.2.0/ZipScope-0.2.0-windows-amd64.zip",
          note: "v0.2.0 · 8.9 MB",
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/zip-scope/releases",
          note: "Older versions",
        },
      ],
    },
    {
      name: "Soundcore Switch",
      href: "https://github.com/tonbiattack/soundcore-switch",
      icon: "/apps/soundcore-switch-icon.png",
      platform: "Android · Windows",
      description:
        "An app to check and switch the multipoint connection target of Soundcore earbuds without opening the official app. The device-specific RFCOMM protocol was reverse-engineered on real hardware.",
      downloads: [
        {
          label: "Download APK",
          href: "https://github.com/tonbiattack/soundcore-switch/releases/download/v0.1.2/app-debug.apk",
          note: "v0.1.2 · 12 MB",
          primary: true,
        },
        {
          label: "Windows build",
          href: "https://github.com/tonbiattack/soundcore-switch/releases/download/v0.1.2/SoundcoreSwitch-1.0.0.msi",
          note: "v0.1.2 · 60 MB",
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/soundcore-switch/releases",
          note: "Older versions",
        },
      ],
    },
    {
      name: "Game Audio Manager",
      href: "https://github.com/tonbiattack/game-audio-manager",
      icon: "/apps/game-audio-manager-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "A background app that switches the audio output device and mute state per app or game. Registered apps keep their output device while running in the tray, and settings use the Windows audio policy API with no extra tools.",
      wide: {
        src: "/apps/game-audio-manager-list.jpg",
        alt: "Game Audio Manager list showing registered apps, output device, and mute state",
      },
      tall: [],
      downloads: [
        {
          label: "Get it on Microsoft Store",
          href: "https://apps.microsoft.com/detail/9msz7691jxvm",
          note: "Auto-updates",
          primary: true,
        },
        {
          label: "Download ZIP",
          href: "https://github.com/tonbiattack/game-audio-manager/releases/download/v2.0.0/game-audio-manager-2.0.0-win-x64.zip",
          note: "v2.0.0 · 73 MB",
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/game-audio-manager/releases",
          note: "Older versions",
        },
      ],
    },
    {
      name: "Commit Village",
      href: "https://github.com/tonbiattack/commit-village",
      icon: "/apps/commit-village-icon.png",
      platform: "Windows",
      description:
        "Commit Village turns GitHub commits, pull requests, issues, and releases into gold, growing houses, windmills, and fountains along the bottom edge of your desktop. It is a thin strip, so it never gets in the way.",
      wide: {
        src: "/apps/commit-village.jpg",
        alt: "Commit Village pixel-art village strip",
      },
      tall: [],
      downloads: [
        {
          label: "Download installer",
          href: "https://github.com/tonbiattack/commit-village/releases/download/v0.1.0/Commit.Village_0.1.0_x64-setup.exe",
          note: "v0.1.0 · 1.8 MB",
          primary: true,
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/commit-village/releases",
          note: "Older versions",
        },
      ],
    },
    {
      name: "Nightshift",
      href: "https://github.com/tonbiattack/nightshift",
      icon: "/apps/nightshift-icon.png",
      platform: "Windows · Microsoft Store",
      description:
        "A Windows tray app that keeps long-running AI agents and batch jobs alive overnight while turning the display off after 10 seconds, then restores your original power plan in the morning. In night mode the display stays on while you are working and turns off again when input stops.",
      tall: [],
      downloads: [
        {
          label: "Get it on Microsoft Store",
          href: "https://apps.microsoft.com/detail/9P51M2L3ZBR0",
          note: "Auto-updates",
          primary: true,
        },
        {
          label: "Download ZIP",
          href: "https://github.com/tonbiattack/nightshift/releases/download/v0.1.0/nightshift-win-x64.zip",
          note: "v0.1.0 · 80.4 MB",
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/nightshift/releases",
          note: "Older versions",
        },
      ],
    },
  ],
  extensions: [
    {
      name: "Arrow Button Mapper",
      href: "https://chromewebstore.google.com/detail/ejnlggdofblmjagoeijifpjggmgjcibj",
      icon: "/apps/arrow-button-mapper-icon.png",
      meta: "Chrome Web Store",
      description:
        "A Chrome extension that lets you move through links and buttons on a web page with the left and right arrow keys. You can register targets per site.",
      shots: [
        {
          src: "/apps/arrow-button-mapper.jpg",
          alt: "Extension popup with an enable checkbox and a button to record actions",
          cap: "Popup",
        },
        {
          src: "/apps/arrow-button-mapper-1.jpg",
          alt: "Moving between links with the arrow keys",
          cap: "On page",
        },
      ],
    },
    {
      name: "GitHub Bulk Cloner",
      href: "https://chromewebstore.google.com/detail/gnahjocpcgihifhdgoabhednldpcdpgg",
      icon: "/apps/github-bulk-cloner-icon.png",
      meta: "Chrome Web Store",
      description:
        "Check the repositories you want on GitHub's repository list and clone them with git into a chosen Windows folder on the spot. Runs through a Go native host.",
      shots: [
        {
          src: "/apps/github-bulk-cloner.jpg",
          alt: "Repository list with checkboxes and clone buttons",
          cap: "List",
        },
        {
          src: "/apps/github-bulk-cloner-list.jpg",
          alt: "Selecting several repositories to clone at once",
          cap: "Selection",
        },
        {
          src: "/apps/github-bulk-cloner-done.jpg",
          alt: "List of completed clones",
          cap: "Done",
        },
      ],
    },
    {
      name: "GitHub Repo Sorter",
      href: "https://chromewebstore.google.com/detail/kdfckoloaojcpjpabbcjlbiekiafdmom",
      icon: "/apps/github-repo-sorter-icon.png",
      meta: "Chrome Web Store",
      description:
        "A Chrome extension that reorders the repository list on a GitHub profile by recent activity, treating creation, forking, and pushing as the same kind of activity.",
      shots: [
        {
          src: "/apps/github-repo-sorter-after.jpg",
          alt: "GitHub profile with repositories sorted by recent activity",
        },
      ],
    },
    {
      name: "Web State Inspector",
      href: "https://github.com/tonbiattack/web-state-inspector",
      icon: "/apps/web-state-inspector-icon.png",
      meta: "Chrome DevTools extension",
      description:
        "A Chrome DevTools extension that collects actions, state changes, network traffic, and exceptions on a Timeline and exports them in a form you can hand to an AI. Collected data is never sent off-device.",
      shots: [
        {
          src: "/apps/web-state-inspector-1.jpg",
          alt: "Timeline of actions, state changes, and network traffic in order",
          cap: "Timeline",
        },
        {
          src: "/apps/web-state-inspector-2.jpg",
          alt: "Details of a recorded event",
          cap: "Event",
        },
      ],
    },
  ],
  oss: [
    {
      name: "dsh-whisper-voice",
      href: "https://github.com/tonbiattack/dsh-whisper-voice",
      meta: "DeepSeek Harness plugin · MIT",
      description:
        "A plugin that keeps DeepSeek Harness's standard mic UI and replaces speech recognition with a local Whisper large-v3-turbo model. It includes a prompt tuned for Japanese with English technical terms, and needs no external speech API or API key. Recognition on your PC is local; when used from a remote web UI, the recording is sent to the DSH host.",
    },
    {
      name: "dsh-workspace-project-labels",
      href: "https://github.com/tonbiattack/dsh-workspace-project-labels",
      meta: "DeepSeek Harness plugin · MIT",
      description:
        "A plugin that shows each session's project name as a coloured chip in the DeepSeek Harness Web GUI. Even with the sidebar as one long list, you can tell which project each piece of work belongs to.",
      shots: [
        {
          src: "/apps/dsh-labels-sidebar.jpg",
          alt: "Sidebar with project name chips on each session row",
          cap: "Session list",
        },
        {
          src: "/apps/dsh-labels-search.jpg",
          alt: "Search results filtered by workspace name",
          cap: "Filter",
        },
      ],
    },
    {
      name: "github-fork-issue",
      href: "https://github.com/tonbiattack/github-fork-issue",
      meta: "Chrome extension · MIT",
      description:
        "A Chrome extension that forks a GitHub repository with all its branches, enables Issues, and clones it into a saved folder in one click. It calls git through native messaging.",
      shots: [
        {
          src: "/apps/github-fork-issue-1.jpg",
          alt: "Popup for running fork and clone",
          cap: "Run",
        },
        {
          src: "/apps/github-fork-issue-2.jpg",
          alt: "Results of the cloned repositories",
          cap: "Results",
        },
        {
          src: "/apps/github-fork-issue-3.jpg",
          alt: "Repository settings with Issues enabled",
          cap: "Settings",
        },
      ],
    },
    {
      name: "multi-drive-copy",
      href: "https://github.com/tonbiattack/multi-drive-copy",
      icon: "/apps/driveflow-icon.png",
      meta: "Rust · Windows · Microsoft Store",
      description:
        "A Windows tool that copies selected files to the same relative path on several drives, then moves the source to the Recycle Bin only when SHA-256 matches on every drive.",
      shots: [
        {
          src: "/apps/multi-drive-copy-settings.jpg",
          alt: "Settings screen for choosing destination drives and relative path",
          cap: "Settings",
        },
        {
          src: "/apps/multi-drive-copy-result.jpg",
          alt: "Per-drive copy and verification results",
          cap: "Results",
        },
      ],
      downloads: [
        {
          label: "Get it on Microsoft Store",
          href: "https://apps.microsoft.com/detail/9mtxt2dwfqss",
          note: "Auto-updates",
          primary: true,
        },
        {
          label: "Download EXE",
          href: "https://github.com/tonbiattack/multi-drive-copy/releases/download/v2.8.0/mdcw.exe",
          note: "v2.8.0 · 4.3 MB",
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/multi-drive-copy/releases",
          note: "Older versions",
        },
      ],
    },
    {
      name: "garmin-media-sync",
      href: "https://github.com/tonbiattack/garmin-media-sync",
      icon: "/apps/garmin-media-sync-icon.png",
      meta: "C# · Windows · MIT",
      description:
        "A media manager for Windows aimed at the Garmin Forerunner 165 Music. It transfers and deletes voice files on the device over USB and organizes podcasts by episode order.",
      downloads: [
        {
          label: "Download ZIP",
          href: "https://github.com/tonbiattack/garmin-media-sync/releases/download/v0.1.0/GarminMediaSync-v0.1.0-win-x64.zip",
          note: "v0.1.0 · 63 MB",
          primary: true,
        },
        {
          label: "All releases",
          href: "https://github.com/tonbiattack/garmin-media-sync/releases",
          note: "Older versions",
        },
      ],
    },
    {
      name: "sanwa-keypad-configurator",
      href: "https://github.com/tonbiattack/sanwa-keypad-configurator",
      icon: "/apps/sanwa-icon.png",
      meta: "Go · Windows",
      description:
        "A Windows app for reading and writing key mappings on SANWA keyboards with a numeric keypad. You can change settings without installing the vendor software.",
    },
    {
      name: "agent-config-sync",
      href: "https://github.com/tonbiattack/agent-config-sync",
      meta: "PowerShell · Windows",
      description:
        "A script that syncs configuration files for several AI coding tools — Codex, Claude Code, Cursor, and others — from one canonical source to each tool.",
    },
    {
      name: "dsh-agent-bridge",
      href: "https://github.com/tonbiattack/dsh-agent-bridge",
      meta: "TypeScript · MIT",
      description:
        "A bridge for operating DeepSeek Harness sessions from external editors or CI.",
    },
    {
      name: "link-watcher",
      href: "https://github.com/tonbiattack/link-watcher",
      meta: "Python · GitHub Actions · MIT",
      description:
        "A tool that periodically fetches links from web pages and notifies LINE only of newly added links. Runs on a GitHub Actions schedule or from the CLI.",
    },
    {
      name: "recursive-unzip",
      href: "https://github.com/tonbiattack/recursive-unzip",
      meta: "Go · CLI",
      description:
        "A Go CLI that recursively extracts a ZIP chosen in Explorer until no nested ZIPs remain. Original ZIPs are kept by default.",
    },
  ],
  contributions: [
    {
      name: "python-garminconnect",
      href: "https://github.com/cyberjunky/python-garminconnect/pull/535",
      meta: "cyberjunky/python-garminconnect · merged",
      description:
        "Fixed Garmin adaptive plan (Garmin Coach) workouts being unavailable through the library. Added a method that extracts Coach workouts from the GraphQL schedule summaries and one that fetches a Coach workout by UUID.",
    },
    {
      name: "dsh-mobile",
      href: "https://github.com/saya-ch/dsh-mobile/issues/535",
      meta: "saya-ch/dsh-mobile · Issue #535 investigation",
      description:
        "Investigated why ACP sessions were not shown on mobile by comparing three views: PC, the mobile-only screen, and the stock screen. The cause was not a dsh-mobile sync bug, but DSH's workspace grouping/collapse and ACP sessions not being attached to a workspace. The maintainer independently confirmed the findings and credited the report.",
    },
    {
      name: "dsh-auto-continue",
      href: "https://github.com/HsiangNianian/dsh-auto-continue/pull/98",
      meta: "HsiangNianian/dsh-auto-continue · merged",
      description:
        "Fixed an issue where the self-running loop ignored the model's completion report and kept going. Added a stop-condition check; about 470 lines across 20 files.",
    },
    {
      name: "dsh-mobile",
      href: "https://github.com/saya-ch/dsh-mobile/pull/477",
      meta: "saya-ch/dsh-mobile · merged",
      description:
        "A DeepSeek Harness mobile-access plugin with over 1,000 stars. Polished the Japanese UI text across the plugin, Android app, and Windows client.",
    },
    {
      name: "muse-auto-approve",
      href: "https://github.com/homieyangg/muse-auto-approve/pull/7",
      meta: "homieyangg/muse-auto-approve · merged",
      description:
        "Added a Japanese UI and support for approval cards to a Chrome extension that auto-approves Muse approval cards. 19 files, about 950 lines.",
    },
    {
      name: "TokenTracker",
      href: "https://github.com/xiufengsun/TokenTracker/pull/1308",
      meta: "xiufengsun/TokenTracker · merged",
      description:
        "Added monthly credit-quota tracking for Command Code to the TokenTracker dashboard for AI coding tool usage. Uses the same calculation as the official CLI to show usage and reset time.",
    },
    {
      name: "TokenTracker",
      href: "https://github.com/xiufengsun/TokenTracker/pull/1307",
      meta: "xiufengsun/TokenTracker · merged",
      description:
        "Added rolling 5-hour, 7-day, and monthly credit quotas for OpenKodo to TokenTracker's Limits screen. 31 files, about 1,400 lines, covering API-key resolution order, USD display, and the macOS app view.",
    },
  ],
  writing: [
    { label: "Zenn", href: "https://zenn.dev/tonbi_attack" },
    { label: "Qiita", href: "https://qiita.com/tonbi_attack" },
    {
      label: "GitHub repositories",
      href: "https://github.com/tonbiattack?tab=repositories",
    },
  ],
  stack: [
    {
      label: "Languages",
      items: ["TypeScript", "JavaScript", "Go", "Python", "Java", "Rust", "C#", "Kotlin"],
    },
    {
      label: "Frontend",
      items: ["React", "Next.js", "Astro", "Vite", "Tailwind CSS"],
    },
    {
      label: "Desktop & mobile",
      items: ["Tauri", "Wails", "Android (Jetpack Compose)", "WPF", "WinForms"],
    },
    {
      label: "Tools & infrastructure",
      items: [
        "SQLite",
        "GitHub Actions",
        "GitHub Pages",
        "Chrome extensions (Manifest V3)",
        "DSH plugins & MCP",
      ],
    },
  ],
  contact: {
    email: "teni213638395636@gmail.com",
    note: "Email is the fastest way to reach me about work. I reply within two business days.",
  },
};
