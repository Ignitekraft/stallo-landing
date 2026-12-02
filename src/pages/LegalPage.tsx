import { useEffect, useState } from "react";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import "./stallo-landing.css";

type LegalDocument = "privacy" | "terms";
type SiteTheme = "light" | "dark";

const updatedOn = "2 December 2026";

function getInitialTheme(): SiteTheme {
  const savedTheme = window.localStorage.getItem("stallo-landing-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function LegalPage({ documentType }: { documentType: LegalDocument }) {
  const [theme, setTheme] = useState<SiteTheme>(getInitialTheme);
  const isPrivacy = documentType === "privacy";
  const title = isPrivacy ? "Privacy, explained plainly." : "Terms for using Stallo.";

  useEffect(() => {
    document.title = `${isPrivacy ? "Privacy Policy" : "Terms of Service"} | Stallo`;
  }, [isPrivacy]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    window.localStorage.setItem("stallo-landing-theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <div className="stallo-site legal-page" data-theme={theme}>
      <header className="site-header">
        <div className="header-shell legal-header">
          <a className="stallo-logo" href="/" aria-label="Stallo home">
            <span className="stallo-logo-image" aria-hidden="true">
              <img src={theme === "dark" ? "/stallo-logo-dark.png" : "/stallo-logo-light.png"} alt="" />
            </span>
          </a>
          <div className="legal-header-actions">
            <button
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="nav-theme-toggle"
              onClick={toggleTheme}
              type="button"
            >
              {theme === "light" ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
            </button>
            <a className="legal-back-link" href="/">
              <ArrowLeft size={15} aria-hidden="true" /> Back to Stallo
            </a>
          </div>
        </div>
      </header>

      <main className="legal-main">
        <article className="legal-document">
          <p className="eyebrow">{isPrivacy ? "Your information, treated with care" : "A clear understanding, from the start"}</p>
          <h1>{title}</h1>
          <p className="legal-updated">Ignitekraft Limited · Last updated {updatedOn}</p>
          {isPrivacy ? <PrivacyContent /> : <TermsContent />}
          <aside className="legal-review-note">
            This document describes the current Stallo service in plain language. It is not legal advice; please have
            qualified Nigerian counsel review it before public release, especially the data-retention and billing
            details.
          </aside>
        </article>
      </main>

      <footer className="site-footer legal-footer">
        <div className="section-shell footer-main">
          <a className="footer-brand" href="/" aria-label="Stallo home">
            <span className="stallo-logo-image" aria-hidden="true">
              <img src="/stallo-logo-dark.png" alt="" />
            </span>
          </a>
          <nav className="footer-links" aria-label="Legal navigation">
            <a href="/privacy">Privacy policy</a>
            <a href="/terms">Terms of service</a>
            <a href="mailto:support@ignitekraft.com">Contact support</a>
          </nav>
          <a className="footer-top" href="/">Back to Stallo</a>
        </div>
        <div className="section-shell footer-bottom">
          <span>© {new Date().getFullYear()} Ignitekraft Limited</span>
          <span>Made for the people behind the business.</span>
        </div>
      </footer>
    </div>
  );
}

function PrivacyContent() {
  return (
    <div className="legal-content">
      <p>
        Stallo is a business app from Ignitekraft Limited, a company based in Nigeria. This policy explains what
        information the Stallo website and app handle, why they need it, and how to ask us about it.
      </p>

      <section>
        <h2>Information you and your team add</h2>
        <p>
          When you create an account or use a workspace, Stallo may handle your name and email, business and branch
          details, team access, products and stock, sales and payment records, customer and supplier details, bookings,
          invoices, accounting entries, and storefront content. The exact information depends on the features your
          business uses and chooses to enter.
        </p>
        <p>
          A business may enter personal information about its customers, staff, or suppliers. The business and its
          authorized team are responsible for having a proper reason to enter that information and for explaining their
          use of Stallo to those people.
        </p>
      </section>

      <section>
        <h2>Account, device, and payment information</h2>
        <p>
          Stallo uses Supabase for account sign-in and its workspace data services. The app keeps an authenticated
          session on your device so you do not have to sign in every time. If you allow notifications, the app registers
          a device push token and platform so workspace notifications can reach that device.
        </p>
        <p>
          Wallet top-ups and subscription payments use Flutterwave hosted checkout. Stallo receives transaction and
          payment-status details needed to confirm and record the payment; payment details entered in checkout are
          handled by Flutterwave under its own terms and privacy notice.
        </p>
        <p>
          If you contact support, we will receive the information you include in your message and use it to respond and
          help resolve the issue.
        </p>
      </section>

      <section>
        <h2>Why we use information</h2>
        <ul>
          <li>To provide sign-in, workspaces, sales, inventory, customer records, subscriptions, and other features you request.</li>
          <li>To process and verify wallet or subscription payments and keep accurate transaction records.</li>
          <li>To deliver notifications you enable, protect accounts, troubleshoot failures, and support your business.</li>
          <li>To meet legal obligations and establish or respond to disputes where necessary.</li>
        </ul>
      </section>

      <section>
        <h2>Who helps us provide Stallo</h2>
        <p>
          We share information only as needed to run the service, respond to you, protect Stallo, or meet the law. This
          includes Supabase for account and workspace services, Flutterwave for hosted payments, and Expo’s push
          notification service when you enable notifications. The website also requests font files from Google Fonts.
          These providers may process information under their own privacy notices and may operate in other countries.
        </p>
        <p>We do not sell personal information.</p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep information while it is needed to provide Stallo and for legitimate business, security, accounting,
          dispute-resolution, and legal purposes. Some financial or transaction records may need to be retained after a
          workspace closes. Retention periods depend on the record and applicable requirements; contact us if you want
          to ask about a particular record or request deletion.
        </p>
      </section>

      <section>
        <h2>Your choices and requests</h2>
        <p>
          You can manage notification permission in your device settings and change the website’s light or dark
          preference in your browser. Where applicable law provides, you may ask to access or correct personal
          information, request deletion or restriction, object to certain uses, or withdraw consent. We may need to
          verify your identity and may retain records we are legally required to keep.
        </p>
        <p>
          A workspace owner can start a workspace-deletion request from Settings in the app; the request sends a
          confirmation email to workspace owners. For an individual privacy request or help with that process, email{" "}
          <a href="mailto:support@ignitekraft.com?subject=Stallo%20privacy%20request">support@ignitekraft.com</a>.
          If the information belongs to a business customer’s workspace, contact that business first; it may need to
          make the request as the account owner.
        </p>
      </section>

      <section>
        <h2>Keeping information safe</h2>
        <p>
          We use access controls and other safeguards intended to protect information. No online service or method of
          storage can be guaranteed completely secure, so please keep your sign-in details private and tell us promptly
          if you suspect account misuse.
        </p>
      </section>

      <section>
        <h2>Children and policy updates</h2>
        <p>
          Stallo is a business service and is not designed for children. We may update this policy as the service or
          legal requirements change. The latest version and its update date will be posted on this page.
        </p>
      </section>
    </div>
  );
}

function TermsContent() {
  return (
    <div className="legal-content">
      <p>
        These terms cover your use of the Stallo website and mobile app, which are provided by Ignitekraft Limited in
        Nigeria. By using Stallo, you agree to these terms. If you use it for a business, you confirm that you are
        allowed to accept them for that business.
      </p>

      <section>
        <h2>Your account and workspace</h2>
        <p>
          Provide accurate account information, keep your sign-in details secure, and tell us if you believe someone
          else has accessed your account. You are responsible for the activity of people you invite to your workspace
          and for setting their access appropriately.
        </p>
      </section>

      <section>
        <h2>Using business and customer information</h2>
        <p>
          You remain responsible for the information your team enters, including customer, employee, supplier, sales,
          and financial records. You must have the rights and permissions needed to use that information in Stallo,
          follow applicable privacy and consumer laws, and avoid entering information you are not authorized to use.
        </p>
      </section>

      <section>
        <h2>Plans, subscriptions, and payments</h2>
        <p>
          Some features require a paid plan. The plan, price, billing period, and payment details shown in the app or
          hosted checkout at the time of purchase apply to that transaction. Flutterwave processes wallet top-ups and
          subscription checkout; its own checkout terms also apply. Stallo may limit features according to the active
          plan shown in your workspace.
        </p>
        <p>
          Review the in-app subscription screen for current plan status and available actions. If a renewal,
          cancellation, or refund detail is not clearly shown there, contact{" "}
          <a href="mailto:support@ignitekraft.com?subject=Stallo%20subscription%20question">support@ignitekraft.com</a>
          {" "}before making a payment. Wallet services and third-party catalogs depend on provider availability and may
          change.
        </p>
      </section>

      <section>
        <h2>Use Stallo responsibly</h2>
        <p>
          Do not use Stallo to break the law, deceive others, interfere with the service, bypass access controls, or
          upload content that you do not have permission to use. Do not attempt to access another business’s workspace
          or disrupt Stallo or its providers.
        </p>
      </section>

      <section>
        <h2>Service availability and other providers</h2>
        <p>
          We work to keep Stallo useful and reliable, but maintenance, connectivity, or a provider issue can interrupt
          some features. Payment processing, push delivery, and other third-party services are also subject to their
          own availability and terms. We may change or discontinue features as the service develops.
        </p>
      </section>

      <section>
        <h2>Our content and software</h2>
        <p>
          Stallo’s software, branding, and original site content belong to Ignitekraft Limited or its licensors. We give
          you a limited, non-exclusive, non-transferable permission to use Stallo for your business while you follow
          these terms. You keep your rights to the business information and content you provide.
        </p>
      </section>

      <section>
        <h2>Suspension, closure, and changes</h2>
        <p>
          Contact support if you want to close a workspace or need help with account information. We may restrict
          access when reasonably needed to protect users, investigate misuse, comply with law, or address a serious
          security risk. We may update these terms and will post the current version and update date here.
        </p>
      </section>

      <section>
        <h2>Questions and applicable law</h2>
        <p>
          These terms are governed by the laws of Nigeria, subject to any consumer rights or other protections that
          cannot legally be excluded. Questions about the service or these terms can be sent to{" "}
          <a href="mailto:support@ignitekraft.com">support@ignitekraft.com</a>.
        </p>
      </section>
    </div>
  );
}
