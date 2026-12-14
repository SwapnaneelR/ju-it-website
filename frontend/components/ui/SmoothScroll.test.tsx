import { render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UIProvider } from "./UIProvider";
import { SmoothScroll } from "./SmoothScroll";

const state = vi.hoisted(() => {
  const instance = {
    raf: vi.fn(),
    stop: vi.fn(),
    start: vi.fn(),
    resize: vi.fn(),
    reset: vi.fn(),
    destroy: vi.fn(),
  };

  const LenisMock = vi.fn(function LenisConstructor() {
    return instance;
  });

  const resize = {
    callback: null as ResizeObserverCallback | null,
    observe: vi.fn(),
    disconnect: vi.fn(),
  };

  function ResizeObserverMock(callback: ResizeObserverCallback) {
    resize.callback = callback;
    return { observe: resize.observe, disconnect: resize.disconnect, unobserve: vi.fn() };
  }

  const pathname = vi.fn(() => "/");

  return { instance, LenisMock, resize, ResizeObserverMock, pathname };
});

vi.mock("next/navigation", () => ({
  usePathname: () => state.pathname(),
}));

vi.mock("lenis", () => ({
  default: state.LenisMock,
}));

function renderSmoothScroll() {
  return render(
    <UIProvider>
      <SmoothScroll />
    </UIProvider>,
  );
}

async function waitForLenis() {
  await waitFor(() => expect(state.LenisMock).toHaveBeenCalled());
}

describe("SmoothScroll", () => {
  beforeEach(() => {
    state.pathname.mockReturnValue("/");
    state.resize.callback = null;
    vi.stubGlobal("ResizeObserver", state.ResizeObserverMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("observes document.body for height changes", async () => {
    renderSmoothScroll();
    await waitForLenis();

    expect(state.resize.observe).toHaveBeenCalledWith(document.body);
  });

  it("resizes when the observed document height changes", async () => {
    renderSmoothScroll();
    await waitForLenis();

    state.resize.callback?.([], {} as ResizeObserver);

    await waitFor(() => expect(state.instance.resize).toHaveBeenCalled());
  });

  it("resets and resizes when the route changes", async () => {
    const { rerender } = renderSmoothScroll();
    await waitForLenis();

    state.pathname.mockReturnValue("/notices");

    rerender(
      <UIProvider>
        <SmoothScroll />
      </UIProvider>,
    );

    expect(state.instance.reset).toHaveBeenCalled();
    expect(state.instance.resize).toHaveBeenCalled();
  });

  it("disconnects the observer and destroys Lenis on unmount", async () => {
    const { unmount } = renderSmoothScroll();
    await waitForLenis();

    unmount();

    expect(state.resize.disconnect).toHaveBeenCalled();
    expect(state.instance.destroy).toHaveBeenCalled();
  });
});
