export type Lang = "ja" | "en" | "zh";

export type Demo = {
  /** MP4 path under `client/public`, for example `/demos/type-rush.mp4`. */
  src: string;
  /** Poster image shown before playback. */
  poster: string;
  /** Rendered size in pixels; keeps the layout stable before metadata arrives. */
  width: number;
  height: number;
  /** One line describing what the clip shows. */
  label: string;
  /** Length in seconds, used in the play button label. */
  duration?: number;
};

export type Shot = { src: string; alt: string; cap?: string };

export type Download = {
  label: string;
  href: string;
  note: string;
  /** Primary acquisition route, shown as the filled button. */
  primary?: boolean;
};

export type Entry = {
  name: string;
  href: string;
  meta: string;
  description: string;
  icon?: string;
  shots?: Shot[];
  downloads?: Download[];
  demo?: Demo;
};

export type App = {
  name: string;
  href: string;
  icon: string;
  platform: string;
  description: string;
  /** Landscape desktop capture paired with the phone shots. */
  wide?: Shot;
  /** Portrait captures laid out side by side at one height. */
  tall?: Shot[];
  downloads: Download[];
};

export type Extension = {
  name: string;
  href: string;
  icon: string;
  meta: string;
  description: string;
  shots: Shot[];
};

export type TestItem = { label: string; href: string; shot: Shot };
export type WritingItem = { label: string; href: string };
export type StackGroup = { label: string; items: string[] };
export type Contact = { email: string; note: string };

export type SwitchLink = {
  lang: Lang;
  /** Value for the HTML `lang` attribute, for example `zh-CN`. */
  htmlLang: string;
  label: string;
  href: string;
};

export type DemoLabels = {
  play: string;
  pause: string;
  playShort: string;
  pauseShort: string;
  duration: (seconds: number) => string;
};

/** A sentence with embedded links, rendered in order by the page. */
export type FootPart = { text: string } | { link: { href: string; label: string } };

export type HomeContent = {
  switches: SwitchLink[];
  demoLabels: DemoLabels;
  skipLink: string;
  navLabel: string;
  contactNav: string;
  lead: string;
  sitesTitle: string;
  testsTitle: string;
  testsDesc: string;
  appsTitle: string;
  extensionsTitle: string;
  ossTitle: string;
  ossDesc: string;
  contributionsTitle: string;
  contributionsDesc: string;
  contributionsGraphAlt: string;
  contributionsFoot: FootPart[];
  stackTitle: string;
  stackDesc: string;
  contactTitle: string;
  contactDesc: string;
  writingTitle: string;
  footerContactLabel: string;
  footerContactLink: string;
  footerContactAfter: string;
  footerSourceLabel: string;
  footerSourceLink: string;
  footerSourceAfter: string;
  errorTitle: string;
  errorBody: string;
  errorReload: string;
  byTests: TestItem[];
  sites: Entry[];
  apps: App[];
  extensions: Extension[];
  oss: Entry[];
  contributions: Entry[];
  writing: WritingItem[];
  stack: StackGroup[];
  contact: Contact;
};
