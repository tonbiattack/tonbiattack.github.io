import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Home from "./Home";
import { getContent } from "@/content";

afterEach(cleanup);

describe("Home", () => {
  it("lists the tech stack by category", () => {
    render(<Home />);

    const section = screen
      .getByRole("heading", { level: 2, name: "技術スタック" })
      .closest("section");
    expect(section).not.toBeNull();
    if (!section) return;

    const labels = Array.from(section.querySelectorAll("dt")).map(
      (node) => node.textContent,
    );
    expect(labels).toEqual([
      "言語",
      "フロントエンド",
      "デスクトップ・モバイル",
      "ツール・基盤",
    ]);
    expect(section).toHaveTextContent("TypeScript");
    expect(section).toHaveTextContent("React");
    expect(section).toHaveTextContent("Wails");
    expect(section).toHaveTextContent("GitHub Actions");
  });

  it("renders the English page with an English tech stack", () => {
    render(<Home lang="en" />);

    const section = screen
      .getByRole("heading", { level: 2, name: "Tech stack" })
      .closest("section");
    expect(section).not.toBeNull();
    if (!section) return;

    const labels = Array.from(section.querySelectorAll("dt")).map(
      (node) => node.textContent,
    );
    expect(labels).toEqual([
      "Languages",
      "Frontend",
      "Desktop & mobile",
      "Tools & infrastructure",
    ]);
    expect(screen.getByRole("link", { name: "日本語" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "中文" })).toHaveAttribute("href", "/zh/");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "#contact",
    );
  });

  it("renders the Chinese page with a Chinese tech stack", () => {
    render(<Home lang="zh" />);

    const section = screen
      .getByRole("heading", { level: 2, name: "技术栈" })
      .closest("section");
    expect(section).not.toBeNull();
    if (!section) return;

    const labels = Array.from(section.querySelectorAll("dt")).map(
      (node) => node.textContent,
    );
    expect(labels).toEqual(["语言", "前端", "桌面与移动端", "工具与基础设施"]);
    expect(screen.getByRole("link", { name: "日本語" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/");
    expect(screen.getByRole("link", { name: "工作委托" })).toHaveAttribute(
      "href",
      "#contact",
    );
    expect(screen.getByRole("heading", { level: 2, name: "工作委托" })).toBeDefined();
  });

  it("links to the English and Chinese pages from the Japanese page", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/");
    expect(screen.getByRole("link", { name: "中文" })).toHaveAttribute("href", "/zh/");
  });

  it("keeps every entry fully described in all languages", () => {
    for (const lang of ["ja", "en", "zh"] as const) {
      const c = getContent(lang);
      for (const entry of [...c.sites, ...c.oss, ...c.contributions]) {
        expect(entry.description.trim(), `${lang} ${entry.name}`).not.toBe("");
        expect(entry.meta.trim(), `${lang} ${entry.name}`).not.toBe("");
        for (const shot of entry.shots ?? []) {
          expect(shot.alt.trim(), `${lang} ${entry.name} shot`).not.toBe("");
        }
        if (entry.demo) {
          expect(entry.demo.label.trim(), `${lang} ${entry.name} demo`).not.toBe("");
        }
      }
      for (const app of c.apps) {
        expect(app.description.trim(), `${lang} ${app.name}`).not.toBe("");
        expect(app.platform.trim(), `${lang} ${app.name}`).not.toBe("");
        if (app.wide) expect(app.wide.alt.trim(), `${lang} ${app.name}`).not.toBe("");
        for (const shot of app.tall ?? []) {
          expect(shot.alt.trim(), `${lang} ${app.name} shot`).not.toBe("");
        }
        for (const download of app.downloads) {
          expect(download.label.trim(), `${lang} ${app.name}`).not.toBe("");
          expect(download.note.trim(), `${lang} ${app.name}`).not.toBe("");
        }
      }
      for (const ext of c.extensions) {
        expect(ext.description.trim(), `${lang} ${ext.name}`).not.toBe("");
        for (const shot of ext.shots) {
          expect(shot.alt.trim(), `${lang} ${ext.name}`).not.toBe("");
        }
      }
    }
  });
});
