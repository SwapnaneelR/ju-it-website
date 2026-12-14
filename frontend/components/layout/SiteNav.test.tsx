import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SiteNav } from "./SiteNav";
import { UIProvider } from "@/components/ui/UIProvider";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

function renderNav() {
  return render(
    <UIProvider>
      <SiteNav />
    </UIProvider>,
  );
}

function primaryNav() {
  return screen.getByRole("navigation", { name: "Primary" });
}

describe("SiteNav desktop", () => {
  it("shows Notices and Faculty as individual links", () => {
    renderNav();

    const nav = primaryNav();

    expect(within(nav).getByRole("link", { name: "Notices" })).toHaveAttribute(
      "href",
      "/notices",
    );
    expect(within(nav).getByRole("link", { name: "Faculty" })).toHaveAttribute(
      "href",
      "/faculty",
    );
  });

  it("replaces Academics and Placements with top-level dropdowns", () => {
    renderNav();

    const nav = primaryNav();

    expect(within(nav).getByRole("button", { name: "Courses" })).toBeInTheDocument();
    expect(within(nav).getByRole("button", { name: "Events" })).toBeInTheDocument();
    expect(
      within(nav).getByRole("button", { name: "Students' Corner" }),
    ).toBeInTheDocument();
    expect(within(nav).queryByText("Academics")).toBeNull();
    expect(
      within(nav).queryByRole("button", { name: "Placements" }),
    ).toBeNull();
  });

  it("keeps Contact and Research out of the navbar", () => {
    renderNav();

    const nav = primaryNav();

    expect(within(nav).queryByRole("link", { name: "Contact" })).toBeNull();
    expect(within(nav).queryByRole("link", { name: "Research" })).toBeNull();
  });

  it("opens Students' Corner with the student links", async () => {
    const user = userEvent.setup();
    renderNav();

    const nav = primaryNav();
    await user.click(within(nav).getByRole("button", { name: "Students' Corner" }));

    for (const [name, href] of [
      ["Placements", "/placements"],
      ["Internships", "/internships"],
      ["Clubs", "/clubs"],
      ["Alumni", "/alumni"],
      ["Magazine", "/magazine"],
    ]) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    }
  });

  it("adds All Courses last in the Courses dropdown", async () => {
    const user = userEvent.setup();
    renderNav();

    const nav = primaryNav();
    await user.click(within(nav).getByRole("button", { name: "Courses" }));

    const links = within(nav).getAllByRole("link");
    const allCourses = within(nav).getByRole("link", { name: "All Courses" });

    expect(allCourses).toHaveAttribute("href", "/courses");
    expect(links.at(-1)).toBe(allCourses);
  });
});

describe("SiteNav overlay menu", () => {
  it("shows Contact and Research only inside the overlay menu", async () => {
    const user = userEvent.setup();
    renderNav();

    await user.click(screen.getAllByRole("button", { name: "Menu" })[0]);

    const overlay = screen.getByRole("navigation", { name: "Expanded" });

    expect(
      within(overlay).getByRole("link", { name: "Research" }),
    ).toHaveAttribute("href", "/research");
    expect(
      within(overlay).getByRole("link", { name: "Contact" }),
    ).toHaveAttribute("href", "/contact");
    expect(within(overlay).getByRole("link", { name: "Notices" })).toHaveAttribute(
      "href",
      "/notices",
    );
    expect(within(overlay).getByRole("link", { name: "Faculty" })).toHaveAttribute(
      "href",
      "/faculty",
    );
    expect(within(overlay).queryByText("Academics")).toBeNull();
  });

  it("moves Clubs and Magazine into Students' Corner", async () => {
    const user = userEvent.setup();
    renderNav();

    await user.click(screen.getAllByRole("button", { name: "Menu" })[0]);

    const overlay = screen.getByRole("navigation", { name: "Expanded" });

    expect(within(overlay).queryByRole("link", { name: "Clubs" })).toBeNull();
    expect(within(overlay).queryByRole("link", { name: "Magazine" })).toBeNull();

    await user.click(
      within(overlay).getByRole("button", { name: "Students' Corner" }),
    );

    for (const [name, href] of [
      ["Placements", "/placements"],
      ["Internships", "/internships"],
      ["Clubs", "/clubs"],
      ["Alumni", "/alumni"],
      ["Magazine", "/magazine"],
    ]) {
      expect(within(overlay).getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    }
  });
});
