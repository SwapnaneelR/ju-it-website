import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { alumniApi, type Alumni } from "@/lib/api";
import { AlumniBrowser } from "./AlumniBrowser";

const nav = vi.hoisted(() => ({ push: vi.fn(), query: "" }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: nav.push }),
  useSearchParams: () => new URLSearchParams(nav.query),
}));

function alum(overrides: Partial<Alumni> = {}): Alumni {
  return {
    id: "1",
    name: "Alice",
    company: "Acme",
    linkedin_url: null,
    batch: 2020,
    ...overrides,
  };
}

function mockList(result: Awaited<ReturnType<typeof alumniApi.list>>) {
  return vi.spyOn(alumniApi, "list").mockResolvedValue(result);
}

beforeEach(() => {
  nav.push.mockReset();
  nav.query = "";
});

describe("AlumniBrowser", () => {
  it("shows a loading skeleton while fetching a batch", async () => {
    nav.query = "batch=2020";
    let resolve!: (value: Awaited<ReturnType<typeof alumniApi.list>>) => void;
    vi.spyOn(alumniApi, "list").mockReturnValue(
      new Promise((done) => {
        resolve = done;
      }),
    );

    render(<AlumniBrowser />);

    expect(screen.getByLabelText("Loading alumni")).toBeInTheDocument();

    resolve({ success: true, data: [alum()], batch: 2020, batches: [2020] });
    expect(await screen.findByText("Alice")).toBeInTheDocument();
  });

  it("renders alumni with batch summary and LinkedIn link", async () => {
    mockList({
      success: true,
      data: [
        alum({ id: "1", name: "Alice", linkedin_url: "https://in/alice" }),
        alum({ id: "2", name: "Bob", company: null }),
      ],
      batch: 2020,
      batches: [2020, 2019],
    });

    render(<AlumniBrowser />);

    expect(await screen.findByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
    expect(screen.getByText(/Showing 2 of 2 alumni/)).toBeInTheDocument();

    const link = screen.getByRole("link", { name: "Alice on LinkedIn" });
    expect(link).toHaveAttribute("href", "https://in/alice");
    expect(screen.queryByRole("link", { name: "Bob on LinkedIn" })).toBeNull();
  });

  it("shows the empty state when there are no batches", async () => {
    mockList({ success: true, data: [], batch: null, batches: [] });

    render(<AlumniBrowser />);

    expect(await screen.findByText("No alumni yet")).toBeInTheDocument();
  });

  it("shows the error state when loading fails", async () => {
    vi.spyOn(alumniApi, "list").mockRejectedValue(new Error("boom"));

    render(<AlumniBrowser />);

    expect(
      await screen.findByText("Could not load alumni"),
    ).toBeInTheDocument();
  });

  it("filters by name and company and reports no matches", async () => {
    const user = userEvent.setup();
    mockList({
      success: true,
      data: [
        alum({ id: "1", name: "Alice", company: "Acme" }),
        alum({ id: "2", name: "Bob", company: "Globex" }),
      ],
      batch: 2020,
      batches: [2020],
    });

    render(<AlumniBrowser />);
    await screen.findByText("Alice");

    const search = screen.getByRole("searchbox");

    await user.type(search, "glob");
    expect(screen.queryByText("Alice")).toBeNull();
    expect(screen.getByText("Bob")).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, "acme");
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.queryByText("Bob")).toBeNull();

    await user.clear(search);
    await user.type(search, "zzz");
    expect(screen.getByText("No matches")).toBeInTheDocument();
  });

  it("requests the batch from the URL and selects it", async () => {
    nav.query = "batch=2019";
    const list = mockList({
      success: true,
      data: [alum({ name: "Alice", batch: 2019 })],
      batch: 2019,
      batches: [2020, 2019],
    });

    render(<AlumniBrowser />);
    await screen.findByText("Alice");

    expect(list).toHaveBeenCalledWith({ batch: 2019 });
    const select = screen.getByRole("combobox") as HTMLSelectElement;
    expect(select.value).toBe("2019");
  });

  it("navigates to the chosen batch", async () => {
    const user = userEvent.setup();
    mockList({
      success: true,
      data: [alum()],
      batch: 2020,
      batches: [2020, 2019],
    });

    render(<AlumniBrowser />);
    await screen.findByText("Alice");

    await user.selectOptions(screen.getByRole("combobox"), "2019");

    expect(nav.push).toHaveBeenCalledWith("/alumni?batch=2019");
  });
});
