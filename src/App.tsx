import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import { I18nProvider } from "@/i18n/I18nProvider";
import { type Locale } from "@/i18n/config";
import { buildLocalizedPath, detectPreferredLocale, isLocale } from "@/i18n/utils";

import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Hero } from "./components/Hero";
import { JoinUs } from "./components/JoinUs";
import { Navbar } from "./components/Navbar";
import { AdminLoginModal } from "./components/AdminLoginModal";
import { ProjectDetail } from "./components/ProjectDetail";
import { Projects } from "./components/Projects";
import { ProjectsAdmin } from "./components/ProjectsAdmin";
import { Products } from "./components/Products";
import { Sponsors } from "./components/Sponsors";
import { ProjectsProvider } from "./lib/projects";

function HomePage() {
  return (
    <>
      <Hero />
      <Sponsors />
      <About />
    </>
  );
}

function RootLocaleRedirect() {
  return <Navigate replace to={`/${detectPreferredLocale()}`} />;
}

function LegacyPathRedirect() {
  const location = useLocation();

  return (
    <Navigate
      replace
      to={buildLocalizedPath(
        `${location.pathname}${location.search}${location.hash}`,
        detectPreferredLocale(),
      )}
    />
  );
}

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  return null;
}

function LocalizedAppFrame({ locale }: { locale: Locale }) {
  const location = useLocation();

  return (
    <ProjectsProvider>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <ScrollToTop />
        <Navbar />
        <main>
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Routes>
                <Route index element={<HomePage />} />
                <Route path="about" element={<About />} />
                <Route path="team" element={<Navigate replace to={`/${locale}`} />} />
                <Route path="gallery" element={<Gallery />} />
                <Route path="projects" element={<Projects />} />
                <Route path="projects/:slug" element={<ProjectDetail />} />
                <Route path="products" element={<Products />} />
                <Route path="sponsors" element={<Sponsors />} />
                <Route path="contact" element={<Contact />} />
                <Route path="join-us" element={<JoinUs />} />
                <Route path="admin/projects" element={<ProjectsAdmin />} />
                <Route path="*" element={<Navigate replace to={`/${locale}`} />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
        <AdminLoginModal />
      </div>
    </ProjectsProvider>
  );
}

function LocalizedRouteBridge() {
  const { locale } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  if (!isLocale(locale)) {
    return <LegacyPathRedirect />;
  }

  const handleLocaleChange = (nextLocale: Locale) => {
    navigate(
      buildLocalizedPath(
        `${location.pathname}${location.search}${location.hash}`,
        nextLocale,
      ),
    );
  };

  return (
    <I18nProvider locale={locale} onLocaleChange={handleLocaleChange}>
      <LocalizedAppFrame locale={locale} />
    </I18nProvider>
  );
}

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
<<<<<<< HEAD
      <Routes>
        <Route path="/" element={<RootLocaleRedirect />} />
        <Route path="/:locale/*" element={<LocalizedRouteBridge />} />
        <Route path="*" element={<LegacyPathRedirect />} />
      </Routes>
    </Router>
  );
}
