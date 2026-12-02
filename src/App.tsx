import Landing from "./pages/StalloLanding";
import { LegalPage } from "./pages/LegalPage";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/privacy") return <LegalPage documentType="privacy" />;
  if (path === "/terms") return <LegalPage documentType="terms" />;

  return <Landing />;
}
