import { ja } from "./ja";
import { en } from "./en";
import { zh } from "./zh";
import type { HomeContent, Lang } from "./types";

export type {
  App,
  Contact,
  Demo,
  DemoLabels,
  Download,
  Entry,
  Extension,
  FootPart,
  HomeContent,
  Lang,
  Shot,
  StackGroup,
  SwitchLink,
  TestItem,
  WritingItem,
} from "./types";

export const content: Record<Lang, HomeContent> = { ja, en, zh };

export function getContent(lang: Lang): HomeContent {
  return content[lang];
}
