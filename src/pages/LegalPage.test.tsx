import { fireEvent, render, screen, within } from "@testing-library/react";
import { LegalPage } from "./LegalPage";

describe("Stallo legal pages", () => {
  it("explains privacy practices and provides a privacy request contact", () => {
    window.localStorage.removeItem("stallo-landing-theme");
    render(<LegalPage documentType="privacy" />);

    expect(screen.getByRole("heading", { name: "Privacy, explained plainly." })).toBeInTheDocument();
    expect(screen.getByText(/Supabase for account and workspace services/)).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "support@ignitekraft.com" }).some(
        (link) => link.getAttribute("href") === "mailto:support@ignitekraft.com?subject=Stallo%20privacy%20request",
      ),
    ).toBe(true);
    expect(screen.getByRole("link", { name: "Terms of service" })).toHaveAttribute("href", "/terms");
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByRole("link", { name: "Stallo home" }).querySelector("img")).toHaveAttribute(
      "src",
      "/stallo-logo-dark.png",
    );
  });

  it("provides service terms and lets visitors switch the page theme", () => {
    window.localStorage.removeItem("stallo-landing-theme");
    render(<LegalPage documentType="terms" />);

    expect(screen.getByRole("heading", { name: "Terms for using Stallo." })).toBeInTheDocument();
    expect(screen.getByText(/laws of Nigeria/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));

    expect(document.querySelector(".legal-page")).toHaveAttribute("data-theme", "dark");
    expect(window.localStorage.getItem("stallo-landing-theme")).toBe("dark");
    expect(
      within(screen.getByRole("contentinfo")).getByRole("link", { name: "Stallo home" }).querySelector("img"),
    ).toHaveAttribute("src", "/stallo-logo-dark.png");
  });
});
