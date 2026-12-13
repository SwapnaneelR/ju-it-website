import React, { forwardRef, useImperativeHandle } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MagazineReader } from "./MagazineReader";

const flipNextMock = vi.fn();
const flipPrevMock = vi.fn();
const turnToPageMock = vi.fn();

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
  }: {
    src: string;
    alt: string;
    // eslint-disable-next-line @next/next/no-img-element
  }) => <img src={src} alt={alt} />,
}));

vi.mock("react-pageflip", () => ({
  default: forwardRef(function MockHTMLFlipBook(
    {
      children,
      onFlip,
    }: {
      children: React.ReactNode;
      onFlip?: (event: { data: number }) => void;
    },
    ref,
  ) {
    useImperativeHandle(ref, () => ({
      pageFlip: () => ({
        flipNext: () => {
          flipNextMock();
          onFlip?.({ data: 1 });
        },
        flipPrev: () => {
          flipPrevMock();
          onFlip?.({ data: 0 });
        },
        turnToPage: (page: number) => {
          turnToPageMock(page);
          onFlip?.({ data: page });
        },
      }),
    }));

    return <div role="region" aria-label="Flipbook">{children}</div>;
  }),
}));

describe("MagazineReader", () => {
  beforeEach(() => {
    flipNextMock.mockClear();
    flipPrevMock.mockClear();
    turnToPageMock.mockClear();

    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })) as unknown as typeof window.matchMedia;
  });

  it("renders The Scholastic Estuary heading and defaults to Volume 6", () => {
    render(<MagazineReader />);

    expect(
      screen.getByRole("heading", { level: 1, name: "The Scholastic Estuary" }),
    ).toBeInTheDocument();

    const volumeSelect = screen.getByRole("combobox", { name: "Select Volume" });
    expect(volumeSelect).toHaveValue("volume6");
    expect(screen.getByText("Page 1 of 45")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Volume 6 — Page 1" }),
    ).toBeInTheDocument();
  });

  it("navigates pages via Next, Prev, First, and Last controls", async () => {
    const user = userEvent.setup();
    render(<MagazineReader />);

    const prevButton = screen.getByRole("button", { name: "Previous page" });
    const nextButton = screen.getByRole("button", { name: "Next page" });
    const firstButton = screen.getByRole("button", { name: "First page" });
    const lastButton = screen.getByRole("button", { name: "Last page" });

    expect(prevButton).toBeDisabled();
    expect(firstButton).toBeDisabled();

    await user.click(nextButton);
    expect(flipNextMock).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Page 2 of 45")).toBeInTheDocument();
    expect(prevButton).toBeEnabled();

    await user.click(prevButton);
    expect(flipPrevMock).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Page 1 of 45")).toBeInTheDocument();

    await user.click(lastButton);
    expect(turnToPageMock).toHaveBeenCalledWith(44);
    expect(screen.getByText("Page 45 of 45")).toBeInTheDocument();
    expect(nextButton).toBeDisabled();

    await user.click(firstButton);
    expect(turnToPageMock).toHaveBeenCalledWith(0);
    expect(screen.getByText("Page 1 of 45")).toBeInTheDocument();
  });

  it("shows Coming Soon state for Volumes 1–5 and allows returning to Volume 6", async () => {
    const user = userEvent.setup();
    render(<MagazineReader />);

    const volumeSelect = screen.getByRole("combobox", { name: "Select Volume" });
    await user.selectOptions(volumeSelect, "volume1");

    expect(volumeSelect).toHaveValue("volume1");
    expect(
      screen.getByRole("heading", { level: 2, name: "Volume 1 — Coming Soon" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Read Volume 6 Now" }));
    expect(volumeSelect).toHaveValue("volume6");
    expect(screen.getByText("Page 1 of 45")).toBeInTheDocument();
  });

  it("lists all 6 volumes in the dropdown selector", () => {
    render(<MagazineReader />);

    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(6);
    expect(options[0]).toHaveTextContent("Volume 1 (Coming Soon)");
    expect(options[5]).toHaveTextContent("Volume 6");
  });
});
