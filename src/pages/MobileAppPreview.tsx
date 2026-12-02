import { Apple, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import "./mobile-app-preview.css";

export type AppPreviewScreen =
  | "overview"
  | "checkout"
  | "wallet"
  | "orders"
  | "inventory"
  | "customers";

export type AppPreviewTheme = "light" | "dark";

const screenLabels: Record<AppPreviewScreen, string> = {
  overview: "Business overview",
  checkout: "Sell",
  wallet: "Wallet",
  orders: "Orders",
  inventory: "Catalog",
  customers: "Customers",
};

const screenFiles: Record<AppPreviewScreen, Record<AppPreviewTheme, string>> = {
  overview: {
    light: "/app-screens/home-light.png",
    dark: "/app-screens/home-dark.png",
  },
  checkout: {
    light: "/app-screens/sell-light.png",
    dark: "/app-screens/sell-dark.png",
  },
  wallet: {
    light: "/app-screens/wallet-light.png",
    dark: "/app-screens/wallet-dark.png",
  },
  orders: {
    light: "/app-screens/orders-light.png",
    dark: "/app-screens/orders-dark.png",
  },
  inventory: {
    light: "/app-screens/catalog-light.png",
    dark: "/app-screens/catalog-dark.png",
  },
  customers: {
    light: "/app-screens/customers-light.png",
    dark: "/app-screens/customers-dark.png",
  },
};

export function MobileAppPreview({
  screen,
  theme = "light",
}: {
  screen: AppPreviewScreen;
  theme?: AppPreviewTheme;
}) {
  const reduceMotion = useReducedMotion();
  const src = screenFiles[screen][theme];

  return (
    <div
      className="app-phone"
      role="group"
      aria-label={`Stallo mobile app preview: ${screenLabels[screen]}`}
    >
      <div className="app-phone-frame app-phone-frame-real">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={src}
            className="app-phone-capture"
            src={src}
            alt={`Stallo ${screenLabels[screen]} screen in ${theme} mode`}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          />
        </AnimatePresence>
        <span className="app-phone-home-indicator" aria-hidden="true" />
      </div>
    </div>
  );
}

export function MobilePhoneCluster() {
  return (
    <div className="app-phone-cluster" role="group" aria-label="Stallo mobile app screens">
      <div className="app-phone-side app-phone-side-left">
        <MobileAppPreview screen="checkout" />
        <span>Sell</span>
      </div>
      <div className="app-phone-primary">
        <MobileAppPreview screen="overview" />
        <span>Home</span>
      </div>
      <div className="app-phone-side app-phone-side-right">
        <MobileAppPreview screen="inventory" />
        <span>Catalog</span>
      </div>
    </div>
  );
}

function StoreBrandIcon({ store }: { store: "apple" | "google-play" }) {
  if (store === "apple") {
    return <Apple aria-hidden="true" />;
  }
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="play-store-mark">
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" fill="currentColor" />
    </svg>
  );
}

export function StoreButtons({ id, inverse = false }: { id?: string; inverse?: boolean }) {
  return (
    <div className={`app-store-buttons${inverse ? " app-store-buttons-inverse" : ""}`} id={id} aria-label="Stallo app store availability">
      <button className="app-store-button" type="button" disabled aria-label="Coming soon on the App Store">
        <StoreBrandIcon store="apple" />
        <span><small>Coming soon on</small><strong>App Store</strong></span>
      </button>
      <button className="app-store-button" type="button" disabled aria-label="Coming soon on Google Play">
        <StoreBrandIcon store="google-play" />
        <span><small>Coming soon on</small><strong>Google Play</strong></span>
      </button>
    </div>
  );
}
