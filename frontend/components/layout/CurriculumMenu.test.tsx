import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CurriculumMenu, MobileCurriculumMenu } from "./CurriculumMenu";
import { COURSE_LINKS } from "@/config/courses";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const expectedLabels = [
  ...COURSE_LINKS.map((item) => item.label),
  "All Courses",
];

describe("CurriculumMenu", () => {
  it("keeps All Courses out of the shared course config", () => {
    expect(COURSE_LINKS.map((item) => item.label)).not.toContain(
      "All Courses",
    );
  });

  it("labels the dropdown Courses and lists course links plus All Courses last", async () => {
    const user = userEvent.setup();
    render(<CurriculumMenu />);

    await user.click(screen.getByRole("button", { name: "Courses" }));

    const menu = screen.getByRole("list");
    const links = within(menu).getAllByRole("link");

    expect(links.map((link) => link.textContent?.trim())).toEqual(
      expectedLabels,
    );
    expect(links.at(-1)).toHaveAttribute("href", "/courses");
    expect(links.at(-1)).toHaveTextContent("All Courses");
  });

  it("renders the same links inside the mobile menu", async () => {
    const user = userEvent.setup();
    render(<MobileCurriculumMenu rowClass="" onNavigate={() => {}} />);

    await user.click(screen.getByRole("button", { name: "Courses" }));

    const links = within(screen.getByRole("list")).getAllByRole("link");

    expect(links.map((link) => link.textContent?.trim())).toEqual(
      expectedLabels,
    );
    expect(links.at(-1)).toHaveAttribute("href", "/courses");
  });
});
