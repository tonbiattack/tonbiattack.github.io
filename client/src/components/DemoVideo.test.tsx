import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { matchMedia } from "@/test-setup";
import { DemoVideo, type Demo } from "./DemoVideo";

const demo: Demo = {
  src: "/demos/type-rush.mp4",
  poster: "/demos/type-rush.jpg",
  width: 960,
  height: 600,
  label: "お題を入力して判定するまで",
  duration: 14,
};

function withMedia(matchesFor: (query: string) => boolean) {
  vi.stubGlobal("matchMedia", matchMedia(matchesFor));
}

beforeEach(() => {
  withMedia((query) => query === "(hover: hover) and (pointer: fine)");
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("DemoVideo", () => {
  it("renders nothing when the app has no clip", () => {
    const { container } = render(<DemoVideo />);
    expect(container).toBeEmptyDOMElement();
  });

  it("shows the poster and label before anything is downloaded", () => {
    render(<DemoVideo demo={demo} />);
    const video = screen.getByLabelText(/お題を入力して判定するまで/);
    expect(video).toHaveAttribute("poster", demo.poster);
    expect(video).not.toHaveAttribute("src");
    expect(video).toHaveAttribute("preload", "none");
    expect(screen.getByText(demo.label)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /デモを再生/ })).toBeInTheDocument();
  });

  it("attaches the source and plays when the button is pressed", () => {
    render(<DemoVideo demo={demo} />);
    const video = screen.getByLabelText(/お題を入力して判定するまで/);
    fireEvent.click(screen.getByRole("button", { name: /デモを再生/ }));

    expect(video).toHaveAttribute("src", demo.src);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "デモを一時停止" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    fireEvent.click(screen.getByRole("button", { name: "デモを一時停止" }));
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: /デモを再生/ })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("does not autoplay on hover when reduced motion is requested", () => {
    withMedia((query) =>
      query === "(hover: hover) and (pointer: fine)"
        ? true
        : query === "(prefers-reduced-motion: reduce)",
    );
    render(<DemoVideo demo={demo} />);
    const video = screen.getByLabelText(/お題を入力して判定するまで/);
    fireEvent.pointerEnter(video);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("does not autoplay on hover on touch devices", () => {
    withMedia((query) => query === "(hover: hover) and (pointer: fine)" && false);
    render(<DemoVideo demo={demo} />);
    fireEvent.pointerEnter(screen.getByLabelText(/お題を入力して判定するまで/));
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("starts on hover when a pointer and motion are both allowed", () => {
    render(<DemoVideo demo={demo} />);
    const video = screen.getByLabelText(/お題を入力して判定するまで/);
    fireEvent.pointerEnter(video);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    fireEvent.pointerLeave(video);
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(1);
  });

  it("uses the supplied labels for the button and the duration", () => {
    render(
      <DemoVideo
        demo={demo}
        labels={{
          play: "Play demo",
          pause: "Pause demo",
          playShort: "Play",
          pauseShort: "Pause",
          duration: (seconds) => ` (${seconds}s)`,
        }}
      />,
    );
    expect(screen.getByRole("button", { name: "Play demo (14s)" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play demo (14s)" }));
    expect(screen.getByRole("button", { name: "Pause demo" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
