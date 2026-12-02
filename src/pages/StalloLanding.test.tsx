import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import StalloLanding from "./StalloLanding";

describe("Stallo landing page", () => {
  it("uses the light-mode Stallo logo by default", () => {
    window.localStorage.removeItem("stallo-landing-theme");
    render(<StalloLanding />);

    const headerLogo = screen.getAllByRole("link", { name: "Stallo home" })[0].querySelector("img");
    expect(headerLogo).toHaveAttribute("src", "/stallo-logo-light.png");
  });

  it("switches the landing page theme and logo from the navigation", async () => {
    window.localStorage.removeItem("stallo-landing-theme");
    const { container } = render(<StalloLanding />);
    const site = container.querySelector(".stallo-site");
    const headerLogoLink = screen.getAllByRole("link", { name: "Stallo home" })[0];
    const themeToggle = screen.getByRole("button", { name: "Switch to dark mode" });
    const desktopCta = container.querySelector(".nav-cta-desktop");

    expect(site).toHaveAttribute("data-theme", "light");
    expect(headerLogoLink.querySelector("img")).toHaveAttribute("src", "/stallo-logo-light.png");
    expect(screen.getByRole("img", { name: "Stallo Customers screen in light mode" })).toBeInTheDocument();
    expect(desktopCta).not.toBeNull();
    if (desktopCta) {
      expect(themeToggle.compareDocumentPosition(desktopCta) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));

    expect(site).toHaveAttribute("data-theme", "dark");
    await waitFor(() => expect(headerLogoLink.querySelector("img")).toHaveAttribute("src", "/stallo-logo-dark.png"));
    expect(await screen.findByRole("img", { name: "Stallo Customers screen in dark mode" })).toBeInTheDocument();
    expect(window.localStorage.getItem("stallo-landing-theme")).toBe("dark");

    fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));

    expect(site).toHaveAttribute("data-theme", "light");
    await waitFor(() => expect(headerLogoLink.querySelector("img")).toHaveAttribute("src", "/stallo-logo-light.png"));
    expect(await screen.findByRole("img", { name: "Stallo Customers screen in light mode" })).toBeInTheDocument();
  });

  it("switches the mobile app preview when a screen tab is selected", () => {
    render(<StalloLanding />);

    fireEvent.click(screen.getByRole("tab", { name: /catalog/i }));

    expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "tab-inventory");
    const catalogScreen = within(screen.getByRole("tabpanel")).getByRole("group", { name: "Stallo mobile app preview: Catalog" });
    expect(within(catalogScreen).getByRole("img", { name: "Stallo Catalog screen in light mode" })).toBeInTheDocument();
  });

  it("shows the wallet screenshot in dark mode when selected", async () => {
    render(<StalloLanding />);

    fireEvent.click(screen.getByRole("tab", { name: /wallet/i }));
    const darkModeButton = screen.getByRole("button", { name: "Dark" });
    fireEvent.click(darkModeButton);

    expect(darkModeButton).toHaveClass("active");
    expect(darkModeButton).toHaveAttribute("aria-pressed", "true");
    const walletTab = screen.getByRole("tab", { name: /wallet/i });
    expect(within(walletTab).getByText("Wallet")).toBeInTheDocument();
    const walletScreen = within(screen.getByRole("tabpanel")).getByRole("group", { name: "Stallo mobile app preview: Wallet" });
    expect(await within(walletScreen).findByRole("img", { name: "Stallo Wallet screen in dark mode" })).toHaveAttribute(
      "src",
      "/app-screens/wallet-dark.png",
    );
  });

  it("switches the storefront preview between products, services, and combined mode", () => {
    render(<StalloLanding />);

    fireEvent.click(screen.getByRole("button", { name: /services/i }));
    expect(screen.getByRole("heading", { name: "Care, with intention." })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /both/i }));
    expect(screen.getByRole("heading", { name: "Good things, all together." })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /both/i }).querySelector("svg")).toHaveClass("lucide-link2");
    expect(document.querySelectorAll(".lucide-sparkles, .shop-art-spark")).toHaveLength(0);

    fireEvent.click(screen.getByRole("button", { name: "Clay storefront theme" }));
    expect(screen.getByRole("button", { name: "Clay storefront theme" }).closest(".storefront-demo")).toHaveClass(
      "storefront-theme-clay",
    );
  });

  it("explains subscription eligibility for zero-markup wallet services", async () => {
    render(<StalloLanding />);

    fireEvent.click(screen.getByRole("tab", { name: /electricity/i }));

    expect(screen.getByRole("heading", { name: /Zero Stallo markup/ })).toBeInTheDocument();
    expect(await screen.findByText("Pay supported electricity bills through one wallet.")).toBeInTheDocument();
    expect(screen.getByText(/eligible active subscription required/i)).toBeInTheDocument();
  });

  it("shows truthful disabled store badges until listings are available", () => {
    render(<StalloLanding />);

    expect(screen.getAllByRole("button", { name: "Coming soon on the App Store" })).toHaveLength(2);
    expect(screen.getAllByRole("button", { name: "Coming soon on Google Play" })).toHaveLength(2);
    expect(screen.getAllByRole("button", { name: "Coming soon on the App Store" }).every((button) => button.hasAttribute("disabled"))).toBe(true);
    expect(screen.getAllByRole("button", { name: "Coming soon on Google Play" }).every((button) => button.hasAttribute("disabled"))).toBe(true);
  });

  it("opens the mobile navigation and closes it after following a link", () => {
    render(<StalloLanding />);
    const menuButton = screen.getByRole("button", { name: "Open navigation menu" });

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(
      within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", { name: "How it works" }),
    );

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });
});
