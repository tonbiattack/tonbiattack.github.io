import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Home from "./Home";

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
});
