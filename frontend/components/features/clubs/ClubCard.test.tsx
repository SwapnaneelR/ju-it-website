import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClubCard } from "./ClubCard";
import { CLUBS } from "@/config/clubs";

describe("CLUBS config", () => {
  it("defines 2 clubs with name, tagline, websiteUrl, and socials", () => {
    expect(CLUBS).toHaveLength(2);
    for (const club of CLUBS) {
      expect(club.name).toBeTruthy();
      expect(club.tagline).toBeTruthy();
      expect(club.websiteUrl).toMatch(/^https?:\/\//);
      expect(club.socials.linkedin).toMatch(/^https?:\/\//);
      expect(club.socials.instagram).toMatch(/^https?:\/\//);
    }
  });
});

describe("ClubCard", () => {
  it("renders club name, tagline, website link, and social links", () => {
    const club = CLUBS[0];
    render(<ClubCard club={club} />);

    expect(
      screen.getByRole("heading", { name: club.name }),
    ).toBeInTheDocument();
    expect(screen.getByText(club.tagline)).toBeInTheDocument();

    const websiteLink = screen.getByRole("link", { name: /visit website/i });
    expect(websiteLink).toHaveAttribute("href", club.websiteUrl);
    expect(websiteLink).toHaveAttribute("target", "_blank");
    expect(websiteLink).toHaveAttribute("rel", "noopener noreferrer");

    const linkedinLink = screen.getByRole("link", {
      name: `${club.name} on LinkedIn`,
    });
    expect(linkedinLink).toHaveAttribute("href", club.socials.linkedin);

    const instagramLink = screen.getByRole("link", {
      name: `${club.name} on Instagram`,
    });
    expect(instagramLink).toHaveAttribute("href", club.socials.instagram);

    const youtubeLink = screen.getByRole("link", {
      name: `${club.name} on Youtube`,
    });
    expect(youtubeLink).toHaveAttribute("href", club.socials.youtube);
  });

  it("renders logo image when logo path is provided", () => {
    render(
      <ClubCard
        club={{
          ...CLUBS[0],
          logo: "/clubs/test-logo.png",
        }}
      />,
    );

    const img = screen.getByRole("img", { name: `${CLUBS[0].name} logo` });
    expect(img).toBeInTheDocument();
  });
});
