import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BadgePercent,
  Banknote,
  CalendarDays,
  Check,
  ChevronDown,
  CreditCard,
  Coffee,
  Flower2,
  Globe2,
  HeartHandshake,
  Link2,
  Menu,
  Moon,
  Palette,
  Package,
  Receipt,
  ScanLine,
  ShoppingBag,
  Sun,
  Tv,
  Users,
  WalletCards,
  Wifi,
  Zap,
  X,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  MobileAppPreview,
  MobilePhoneCluster,
  StoreButtons,
  type AppPreviewTheme,
} from "./MobileAppPreview";
import "./stallo-landing.css";

type ProductTab = "overview" | "checkout" | "wallet" | "inventory" | "customers";

const productTabs: { id: ProductTab; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Home", icon: BarChart3 },
  { id: "checkout", label: "Sell", icon: ScanLine },
  { id: "wallet", label: "Wallet", icon: WalletCards },
  { id: "inventory", label: "Catalog", icon: Package },
  { id: "customers", label: "Customers", icon: Users },
];

type SiteTheme = "light" | "dark";

function getInitialSiteTheme(): SiteTheme {
  const savedTheme = window.localStorage.getItem("stallo-landing-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

const featureCards = [
  {
    icon: ScanLine,
    title: "Make checkout feel simple",
    text: "Find products, build a sale, apply a discount and record the payment method; keep the whole flow together.",
    label: "Point of sale",
  },
  {
    icon: Package,
    title: "Keep stock in view",
    text: "See what’s on hand, spot low-stock items and understand how stock moves across your business.",
    label: "Inventory",
  },
  {
    icon: Users,
    title: "Know the person behind the purchase",
    text: "Keep customer profiles, order history and balances together, ready when your team needs context.",
    label: "Customer records",
  },
  {
    icon: BarChart3,
    title: "Turn activity into insight",
    text: "Follow performance over the right time period and make your next decision with a clearer picture.",
    label: "Business insights",
  },
  {
    icon: WalletCards,
    title: "Get more from every wallet purchase",
    text: "Pay for airtime, data, cable TV and electricity through the aggregator; eligible active plans include zero Stallo markup.",
    label: "Wholesale wallet rates",
  },
  {
    icon: Globe2,
    title: "Take your business online",
    text: "Subscribers can publish a branded storefront for products, services or both, and share it with customers.",
    label: "Your online store",
  },
];

const faqs = [
  {
    question: "What is Stallo?",
    answer: "Stallo is a business app that brings point-of-sale checkout, orders, inventory, customer records and performance insights into one workspace.",
  },
  {
    question: "Can I manage more than one location?",
    answer: "Yes. Stallo supports branch-aware workflows so sales, products and stock can be reviewed in the context of each location.",
  },
  {
    question: "Which payment methods can I record?",
    answer: "You can record the payment method used for a sale, including cash, bank transfer, card, POS terminal and customer credit. Provider-based digital checkout depends on your account setup and availability.",
  },
  {
    question: "Can I record sales when I’m offline?",
    answer: "A previously synced product catalog can be used to record cash sales offline. Those sales sync when connectivity returns; digital payments and some other checkout flows need an internet connection.",
  },
  {
    question: "What can I do with the business wallet?",
    answer: "The wallet supports airtime, data, cable TV and electricity purchases. Active subscription tiers with the zero-markup entitlement pay aggregator prices without an added Stallo markup. Availability and prices depend on the provider catalog.",
  },
  {
    question: "Can I make my own online store?",
    answer: "Yes. Subscribers can build and publish a branded storefront for products, services, or both, choose a design, and configure ways for customers to order or request appointments.",
  },
];

function StalloLogo({ inverse = false, theme = "light" }: { inverse?: boolean; theme?: SiteTheme }) {
  const logoTheme = inverse ? "dark" : theme;
  return (
    <a className="stallo-logo" href="#top" aria-label="Stallo home">
      <span className="stallo-logo-image" aria-hidden="true">
        <img src={logoTheme === "dark" ? "/stallo-logo-dark.png" : "/stallo-logo-light.png"} alt="" />
      </span>
    </a>
  );
}

type StoreType = "products" | "services" | "both";

const storefrontModes: { id: StoreType; label: string; icon: LucideIcon }[] = [
  { id: "products", label: "Products", icon: ShoppingBag },
  { id: "services", label: "Services", icon: CalendarDays },
  { id: "both", label: "Both", icon: Link2 },
];

const storefrontThemes = [
  { id: "jade", label: "Jade", color: "#00FEE0" },
  { id: "clay", label: "Clay", color: "#bd684b" },
  { id: "indigo", label: "Indigo", color: "#5968bd" },
] as const;

const storefrontContent: Record<StoreType, {
  eyebrow: string;
  headline: string;
  description: string;
  action: string;
  items: { title: string; detail: string; price: string; icon: LucideIcon }[];
}> = {
  products: {
    eyebrow: "THE EVERYDAY EDIT",
    headline: "Made to be found.",
    description: "A considered collection, ready to meet its next favourite.",
    action: "Explore the collection",
    items: [
      { title: "Everyday tote", detail: "Made for all the little things", price: "Shop now", icon: ShoppingBag },
      { title: "Sunday ceramics", detail: "Small-batch, hand-finished", price: "Shop now", icon: Coffee },
    ],
  },
  services: {
    eyebrow: "A LITTLE TIME FOR YOU",
    headline: "Care, with intention.",
    description: "Explore services and request a time that works for you.",
    action: "Explore services",
    items: [
      { title: "The reset session", detail: "Personal care · 60 minutes", price: "Request a time", icon: HeartHandshake },
      { title: "One-to-one consult", detail: "Expert advice · 30 minutes", price: "Request a time", icon: CalendarDays },
    ],
  },
  both: {
    eyebrow: "A PLACE FOR ALL YOU DO",
    headline: "Good things, all together.",
    description: "Find your next favourite, or book a little time for yourself.",
    action: "Shop & explore",
    items: [
      { title: "The everyday edit", detail: "Thoughtful finds for home", price: "Shop now", icon: ShoppingBag },
      { title: "Personal styling", detail: "One-to-one · 45 minutes", price: "Request a time", icon: CalendarDays },
    ],
  },
};

function StorefrontShowcase() {
  const [storeType, setStoreType] = useState<StoreType>("both");
  const [theme, setTheme] = useState<(typeof storefrontThemes)[number]["id"]>("jade");
  const reduceMotion = useReducedMotion();
  const content = storefrontContent[storeType];

  return (
    <section className="storefront-section section-pad" id="online-store">
      <div className="section-shell storefront-layout">
        <motion.div
          className="storefront-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <span className="eyebrow"><Globe2 size={14} /> Your own corner of the internet</span>
          <h2>One business.<br /><em>Your own storefront.</em></h2>
          <p>With a Stallo subscription, publish a branded online store for your products, your services, or both. Make it yours with curated layouts, colours and content; then share your store link with customers.</p>

          <div className="storefront-mode-picker" role="group" aria-label="Choose what your storefront sells">
            {storefrontModes.map(({ id, label, icon: Icon }) => (
              <motion.button
                key={id}
                type="button"
                aria-pressed={storeType === id}
                className={storeType === id ? "active" : ""}
                onClick={() => setStoreType(id)}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
              >
                <Icon size={16} />{label}
              </motion.button>
            ))}
          </div>

          <ul className="storefront-benefits">
            <li><Check size={16} /><span><strong>Made for your business</strong><small>Product, service or combined storefront layouts</small></span></li>
            <li><Check size={16} /><span><strong>Branded by you</strong><small>Choose the look, content and store name</small></span></li>
            <li><Check size={16} /><span><strong>Ready to share</strong><small>Publish your store and welcome online customers</small></span></li>
          </ul>

          <a className="text-link" href="#product">See how Stallo works <ArrowRight size={16} /></a>
        </motion.div>

        <motion.div
          className="storefront-demo-wrap"
          initial={reduceMotion ? false : { opacity: 0, y: 20, rotate: 1 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={`storefront-demo storefront-theme-${theme}`}>
            <div className="storefront-browser-bar">
              <span className="browser-dots"><i /><i /><i /></span>
              <span className="storefront-url"><span className="storefront-lock">●</span> your-store · online</span>
              <span className="browser-menu"><i /><i /><i /></span>
            </div>
            <div className="storefront-site-preview">
              <header className="shop-preview-nav">
                <span className="shop-wordmark">goodform<span>.</span></span>
                <nav aria-label="Example storefront navigation"><span>Shop</span><span>Our story</span><span>Contact</span></nav>
                <span className="shop-bag"><ShoppingBag size={16} /><i>2</i></span>
              </header>
              <div className="shop-preview-hero">
                <div className="shop-preview-copy">
                  <span>{content.eyebrow}</span>
                  <h3>{content.headline}</h3>
                  <p>{content.description}</p>
                  <span className="shop-preview-cta" aria-hidden="true">{content.action}<ArrowRight size={14} /></span>
                </div>
                <div className="shop-preview-art" aria-hidden="true">
                  <span className="shop-art-orbit" />
                  <span className="shop-art-object shop-art-object-one"><ShoppingBag size={32} /></span>
                  <span className="shop-art-object shop-art-object-two"><Flower2 size={20} /></span>
                  <span className="shop-art-dot shop-art-dot-one" />
                  <span className="shop-art-dot shop-art-dot-two" />
                </div>
              </div>
              <div className="shop-preview-section-heading">
                <div><small>CURATED FOR YOU</small><h4>{storeType === "services" ? "A few ways we can help" : storeType === "both" ? "The good things" : "Find your new favourite"}</h4></div>
                <span>View all <ArrowUpRight size={13} /></span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  className="shop-preview-items"
                  key={storeType}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22 }}
                >
                  {content.items.map(({ title, detail, price, icon: Icon }, index) => (
                    <motion.article
                      className={`shop-preview-item shop-preview-item-${index + 1}`}
                      key={title}
                      whileHover={reduceMotion ? undefined : { y: -4 }}
                      transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    >
                      <div className={`shop-item-art shop-item-art-${index + 1}`}><Icon size={25} strokeWidth={1.4} /></div>
                      <strong>{title}</strong><small>{detail}</small>
                      <span>{price}<ArrowRight size={12} /></span>
                    </motion.article>
                  ))}
                </motion.div>
              </AnimatePresence>
              <div className="storefront-demo-footer"><span><Check size={12} /> Powered by Stallo</span><span className="storefront-theme-picker" aria-label="Storefront colour theme">
                {storefrontThemes.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-label={`${option.label} storefront theme`}
                    aria-pressed={theme === option.id}
                    className={theme === option.id ? "active" : ""}
                    style={{ backgroundColor: option.color }}
                    onClick={() => setTheme(option.id)}
                  />
                ))}
              </span></div>
            </div>
          </div>
          <div className="storefront-floating-note"><span><Globe2 size={16} /></span><div><strong>Yours to make yours</strong><small>Choose a look. Tell your story. Publish.</small></div><Palette size={15} /></div>
        </motion.div>
      </div>
    </section>
  );
}

const walletServices: { id: string; label: string; icon: LucideIcon; detail: string }[] = [
  { id: "airtime", label: "Airtime", icon: WalletCards, detail: "Top up mobile lines for your business or your customers." },
  { id: "data", label: "Data", icon: Wifi, detail: "Browse available data plans from supported networks." },
  { id: "cable", label: "Cable TV", icon: Tv, detail: "Renew cable subscriptions from the wallet." },
  { id: "electricity", label: "Electricity", icon: Zap, detail: "Pay supported electricity bills through one wallet." },
];

function WalletBenefits() {
  const [activeService, setActiveService] = useState(walletServices[0].id);
  const reduceMotion = useReducedMotion();
  const service = walletServices.find(({ id }) => id === activeService) ?? walletServices[0];
  const ServiceIcon = service.icon;

  return (
    <section className="wallet-benefits-section" id="wallet-benefits">
      <div className="section-shell">
        <motion.div
          className="wallet-benefit-card"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <div className="wallet-benefit-copy">
            <span className="eyebrow eyebrow-light"><BadgePercent size={14} /> A little more in every top-up</span>
            <h2>Wholesale aggregator rates.<br /><em>Zero Stallo markup.</em></h2>
            <p>Active subscription tiers with the zero-markup VTU benefit let you buy supported airtime, data, cable TV and electricity at aggregator prices; eligible active subscriptions add no Stallo markup.</p>
            <p className="wallet-benefit-note">Provider catalog and availability apply. Eligible active subscription required.</p>
            <div className="wallet-service-tabs" role="tablist" aria-label="Wallet services">
              {walletServices.map(({ id, label, icon: Icon }) => (
                <motion.button
                  key={id}
                  role="tab"
                  aria-selected={activeService === id}
                  type="button"
                  className={activeService === id ? "active" : ""}
                  onClick={() => setActiveService(id)}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                >
                  <Icon size={15} />{label}
                </motion.button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="wallet-service-detail"
                key={activeService}
                initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: 8 }}
                transition={{ duration: reduceMotion ? 0 : 0.18 }}
              >
                <span><ServiceIcon size={18} /></span>
                <p><strong>{service.label}, right from your wallet.</strong><small>{service.detail}</small></p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="wallet-benefit-visual" aria-hidden="true">
            <div className="wallet-orbit wallet-orbit-one" />
            <div className="wallet-orbit wallet-orbit-two" />
            <motion.div
              className="wallet-perk-card"
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="wallet-perk-icon"><ServiceIcon size={20} /></span>
              <small>WALLET PURCHASE</small>
              <strong>{service.label}</strong>
              <div className="wallet-perk-rule" />
              <span className="wallet-perk-price"><span>Aggregator price</span><Check size={17} /></span>
              <span className="wallet-zero-markup"><BadgePercent size={14} /> Zero Stallo markup*</span>
            </motion.div>
            <span className="wallet-visual-badge"><Zap size={14} /> SUBSCRIBER PERK</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<ProductTab>("overview");
  const [theme, setTheme] = useState<AppPreviewTheme>("light");
  const reduceMotion = useReducedMotion();

  return (
    <section className="product-section section-pad" id="product">
      <div className="section-shell">
        <div className="section-intro">
          <span className="eyebrow">Made for iOS and Android</span>
          <h2>Your business,<br /><em>in your pocket.</em></h2>
          <p>Explore the Stallo mobile app: check performance, record a sale, review stock and keep customer details close.</p>
        </div>

        <div className="product-tabs" role="tablist" aria-label="Explore Stallo product areas">
          {productTabs.map(({ id, label, icon: Icon }) => (
            <motion.button
              aria-controls="product-preview"
              aria-selected={activeTab === id}
              className={`product-tab${activeTab === id ? " product-tab-active" : ""}`}
              id={`tab-${id}`}
              key={id}
              role="tab"
              type="button"
              onClick={() => setActiveTab(id)}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
            >
              <span className="product-tab-content">
                <Icon size={15} strokeWidth={1.8} />
                {label}
              </span>
              {activeTab === id && <motion.span className="product-tab-indicator" layoutId="product-tab-indicator" />}
            </motion.button>
          ))}
        </div>

        <div className="product-theme-toggle" aria-label="Preview color mode">
          <button
            type="button"
            aria-pressed={theme === "light"}
            className={theme === "light" ? "active" : ""}
            onClick={() => setTheme("light")}
          >
            Light
          </button>
          <button
            type="button"
            aria-pressed={theme === "dark"}
            className={theme === "dark" ? "active" : ""}
            onClick={() => setTheme("dark")}
          >
            Dark
          </button>
        </div>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          key={activeTab}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          id="product-preview"
          className="product-preview"
          transition={{ duration: reduceMotion ? 0 : 0.3 }}
        >
          <MobileAppPreview screen={activeTab} theme={theme} />
        </motion.div>
        <p className="preview-caption">Actual Stallo app screens in light and dark mode. Private customer details are masked.</p>
      </div>
    </section>
  );
}

export default function StalloLanding() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<SiteTheme>(getInitialSiteTheme);

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    window.localStorage.setItem("stallo-landing-theme", nextTheme);
    setTheme(nextTheme);
  };

  useEffect(() => {
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#101915" : "#f7f8f3",
    );
  }, [theme]);

  return (
    <div className="stallo-site" id="top" data-theme={theme}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-shell">
          <StalloLogo theme={theme} />
          <nav className={`site-nav${menuOpen ? " site-nav-open" : ""}`} aria-label="Main navigation" id="mobile-navigation">
            <a href="#product" onClick={closeMenu}>Product</a>
            <a href="#online-store" onClick={closeMenu}>Online store</a>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#wallet-benefits" onClick={closeMenu}>Wallet</a>
            <a href="#how-it-works" onClick={closeMenu}>How it works</a>
            <a href="#faq" onClick={closeMenu}>FAQs</a>
            <a className="nav-cta nav-cta-mobile" href="#download" onClick={closeMenu}>Get the app <ArrowRight size={15} /></a>
          </nav>
          <div className="header-actions">
            <button
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              aria-pressed={theme === "dark"}
              className="nav-theme-toggle"
              onClick={toggleTheme}
              type="button"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -35, scale: 0.75 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 35, scale: 0.75 }}
                  transition={{ duration: reduceMotion ? 0 : 0.18 }}
                >
                  {theme === "light" ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a className="nav-cta nav-cta-desktop" href="#download">Get the app <ArrowRight size={15} /></a>
            <button
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              type="button"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section">
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="hero-shell">
            <motion.div
              className="hero-copy"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55 }}
            >
              <span className="hero-kicker"><span className="kicker-dot" /> Business tools that travel with you</span>
              <h1>Your business.<br /><em>In your pocket.</em></h1>
              <p className="hero-description">Sell in person or online. Keep products, services and customers connected, and get more from everyday wallet purchases; all from one app.</p>
              <div className="hero-actions">
                <StoreButtons />
                <a className="button-quiet" href="#product">Explore app screens <ArrowDown size={16} /></a>
              </div>
              <div className="hero-benefits">
                <span><Check size={14} /> Your own branded online store</span>
                <span><Check size={14} /> Zero-markup VTU on eligible plans</span>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={reduceMotion ? false : { opacity: 0, y: 25, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.12 }}
            >
              <MobilePhoneCluster />
            </motion.div>
          </div>
          <div className="hero-bottom">
            <span className="hero-bottom-label">The everyday essentials, connected</span>
            <div className="capability-list">
              <span><ScanLine size={15} /> Point of sale</span>
              <span><Package size={15} /> Inventory</span>
              <span><Users size={15} /> Customers</span>
              <span><BarChart3 size={15} /> Insights</span>
            </div>
          </div>
        </section>

        <ProductShowcase />

        <StorefrontShowcase />

        <section className="features-section section-pad" id="features">
          <div className="section-shell">
            <div className="features-heading">
              <div className="section-intro section-intro-left">
                <span className="eyebrow">Built around your day</span>
                <h2>Less admin between<br /><em>you and the next sale.</em></h2>
              </div>
              <p>From the counter to the back office, Stallo keeps the moving parts of your business within reach.</p>
            </div>
            <div className="feature-grid">
              {featureCards.map(({ icon: Icon, title, text, label }, index) => (
                <motion.article
                  className={`feature-card feature-card-${index + 1}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  key={title}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={reduceMotion ? undefined : { y: -5, scale: 1.015 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.06 }}
                >
                  <span className="feature-icon"><Icon size={19} strokeWidth={1.7} /></span>
                  <span className="feature-label">{label}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href="#product" aria-label={`Explore ${label.toLowerCase()}`}><ArrowUpRight size={17} /></a>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="workflow-section section-pad" id="how-it-works">
          <div className="section-shell workflow-shell">
            <div className="workflow-copy">
              <span className="eyebrow eyebrow-light">Make the work flow</span>
              <h2>From the first item<br />to a clearer next move.</h2>
              <p>Stallo ties the everyday steps together, so your team can spend less time switching between records and more time serving customers.</p>
              <a className="button-light" href="#product">Explore the workspace <ArrowRight size={16} /></a>
            </div>
            <div className="workflow-steps">
              <article className="workflow-step">
                <span className="step-number">01</span>
                <span className="step-icon"><ShoppingBag size={18} /></span>
                <div><h3>Set up your products</h3><p>Build your catalog and keep stock organized for your business.</p></div>
              </article>
              <article className="workflow-step">
                <span className="step-number">02</span>
                <span className="step-icon"><ScanLine size={18} /></span>
                <div><h3>Record each sale</h3><p>Checkout, payment method and customer details come together in one flow.</p></div>
              </article>
              <article className="workflow-step">
                <span className="step-number">03</span>
                <span className="step-icon"><BarChart3 size={18} /></span>
                <div><h3>See what needs attention</h3><p>Review performance, stock and customer balances with more context.</p></div>
              </article>
            </div>
            <div className="workflow-orbit workflow-orbit-one" aria-hidden="true" />
            <div className="workflow-orbit workflow-orbit-two" aria-hidden="true" />
          </div>
        </section>

        <WalletBenefits />

        <section className="business-section section-pad">
          <div className="section-shell business-layout">
            <div className="business-mobile-preview">
              <MobileAppPreview screen="customers" theme={theme} />
              <span className="business-mobile-caption">Customer records, right at hand</span>
            </div>
            <div className="business-copy">
              <span className="eyebrow">A better view of the whole</span>
              <h2>Good decisions start with connected details.</h2>
              <p>See the relationship between what you sell, what you have and who you serve. Stallo helps your business records work together instead of living in separate corners.</p>
              <ul>
                <li><Check size={16} /> Branch-aware product and sales views</li>
                <li><Check size={16} /> Customer order history and balances</li>
                <li><Check size={16} /> Performance views by the period you choose</li>
              </ul>
              <a className="text-link" href="#product">Explore the Stallo workspace <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="payment-strip">
          <div className="section-shell payment-strip-inner">
            <div>
              <span className="eyebrow">Checkout that fits your business</span>
              <h2>Record the way your customers pay.</h2>
            </div>
            <div className="payment-methods" aria-label="Example payment methods">
              <span><Banknote size={16} /> Cash</span>
              <span><CreditCard size={16} /> Card</span>
              <span><WalletCards size={16} /> Transfer</span>
              <span><ScanLine size={16} /> POS terminal</span>
              <span><Users size={16} /> Customer credit</span>
            </div>
            <p>Payment options depend on your setup and provider availability.</p>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="section-shell faq-layout">
            <div className="faq-intro">
              <span className="eyebrow">Good to know</span>
              <h2>Questions before<br /><em>you get started?</em></h2>
              <p>Here are a few practical details about using Stallo day to day.</p>
              <a className="text-link" href="#product">Explore the product <ArrowRight size={16} /></a>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }) => (
                <details className="faq-item" key={question}>
                  <summary>{question}<ChevronDown size={18} /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" id="download">
          <div className="final-cta-shape" aria-hidden="true" />
          <div className="final-cta-content">
            <span className="eyebrow eyebrow-light">Coming soon for iOS and Android</span>
            <h2>Stallo is coming<br /><em>to your phone.</em></h2>
            <p>We’re getting the Stallo app ready for the App Store and Google Play. Store links will appear here when the app is published.</p>
            <StoreButtons inverse />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-main">
          <div className="footer-brand">
            <StalloLogo inverse />
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#product">Product</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQs</a>
            <a href="/privacy">Privacy policy</a>
            <a href="/terms">Terms of service</a>
            <a href="mailto:support@ignitekraft.com">Contact support</a>
          </nav>
          <a className="footer-top" href="#top">Back to top <ArrowUpRight size={15} /></a>
        </div>
        <div className="section-shell footer-bottom">
          <span>© {new Date().getFullYear()} Stallo. All rights reserved.</span>
          <span>Built for the people behind the business.</span>
        </div>
      </footer>
    </div>
  );
}
