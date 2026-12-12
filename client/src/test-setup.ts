/**
 * jsdom has no media playback and no viewport observer. The components only
 * need their presence and their state changes, so both are stubbed here.
 */
import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

Object.defineProperty(HTMLMediaElement.prototype, "paused", {
  configurable: true,
  get() {
    return this.dataset.paused !== "false";
  },
});

HTMLMediaElement.prototype.play = vi.fn(function (this: HTMLMediaElement) {
  this.dataset.paused = "false";
  this.dispatchEvent(new Event("play"));
  return Promise.resolve();
});

HTMLMediaElement.prototype.pause = vi.fn(function (this: HTMLMediaElement) {
  this.dataset.paused = "true";
  this.dispatchEvent(new Event("pause"));
});

class MockIntersectionObserver {
  observe = vi.fn();
  disconnect = vi.fn();
  unobserve = vi.fn();
  takeRecords = vi.fn(() => []);
}

Object.assign(globalThis, {
  IntersectionObserver: MockIntersectionObserver,
});

export function matchMedia(matchesFor: (query: string) => boolean) {
  return (query: string) => ({
    matches: matchesFor(query),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  });
}
