import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./SiteFooter";
import { SITE_EMAIL } from "@/config/site";

describe("SiteFooter", () => {
  it("links the primary email with a mailto href", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("link", { name: SITE_EMAIL })).toHaveAttribute(
      "href",
      `mailto:${SITE_EMAIL}`,
    );
  });

  it("renders quick links with correct routes", () => {
    render(<SiteFooter />);

    const links: [string, string][] = [
      ["Courses", "/courses"],
      ["Faculty", "/faculty"],
      ["Notices", "/notices"],
      ["Events", "/events"],
      ["Placements", "/placements"],
      ["Contact", "/contact"],
    ];

    for (const [name, href] of links) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("links to the admin area", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("link", { name: "Admin" })).toHaveAttribute(
      "href",
      "/admin",
    );
  });
});
