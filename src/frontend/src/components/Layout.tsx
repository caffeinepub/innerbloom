import { Button } from "@/components/ui/button";
import { Link, useRouter } from "@tanstack/react-router";
import { Flower2, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/chat", label: "Chat" },
  { to: "/tracker", label: "Tracker" },
  { to: "/activities", label: "Activities" },
  { to: "/dashboard", label: "Dashboard" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#F6F2EA" }}
    >
      <header
        className="sticky top-0 z-50 border-b"
        style={{ backgroundColor: "#F6F2EA", borderColor: "#E9E6DF" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 no-underline"
            data-ocid="nav.link"
          >
            <div
              className="w-8 h-8 flex items-center justify-center rounded-full"
              style={{ backgroundColor: "#B9A7DD" }}
            >
              <Flower2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg" style={{ color: "#2E2A3A" }}>
              InnerBloom
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentPath === link.to ? "text-white" : "hover:bg-white/60"}`}
                style={
                  currentPath === link.to
                    ? { backgroundColor: "#B9A7DD", color: "white" }
                    : { color: "#6E6A7A" }
                }
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link to="/dashboard" data-ocid="nav.link">
              <Button
                size="sm"
                className="rounded-full px-5 text-white border-0"
                style={{ backgroundColor: "#B9A7DD" }}
              >
                Dashboard
              </Button>
            </Link>
            {identity ? (
              <Button
                size="sm"
                onClick={clear}
                className="rounded-full px-5 border-0 text-white"
                style={{ backgroundColor: "#98B6A4" }}
                data-ocid="nav.button"
              >
                Sign Out
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={login}
                disabled={isLoggingIn}
                className="rounded-full px-5 border-0 text-white"
                style={{ backgroundColor: "#98B6A4" }}
                data-ocid="nav.button"
              >
                {isLoggingIn ? "Signing in..." : "Login / Signup"}
              </Button>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.button"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" style={{ color: "#2E2A3A" }} />
            ) : (
              <Menu className="w-5 h-5" style={{ color: "#2E2A3A" }} />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t px-4 pb-4"
              style={{ backgroundColor: "#F6F2EA", borderColor: "#E9E6DF" }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block py-2 text-sm font-medium"
                  style={{ color: "#6E6A7A" }}
                  onClick={() => setMobileOpen(false)}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                {identity ? (
                  <Button
                    size="sm"
                    onClick={clear}
                    className="rounded-full w-full text-white border-0"
                    style={{ backgroundColor: "#98B6A4" }}
                  >
                    Sign Out
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={login}
                    disabled={isLoggingIn}
                    className="rounded-full w-full text-white border-0"
                    style={{ backgroundColor: "#98B6A4" }}
                    data-ocid="nav.button"
                  >
                    {isLoggingIn ? "Signing in..." : "Login / Signup"}
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      <footer
        className="border-t mt-16"
        style={{ borderColor: "#E9E6DF", backgroundColor: "#F6F2EA" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 flex items-center justify-center rounded-full"
                style={{ backgroundColor: "#B9A7DD" }}
              >
                <Flower2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold" style={{ color: "#2E2A3A" }}>
                InnerBloom
              </span>
            </div>
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm hover:underline"
                  style={{ color: "#6E6A7A" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="text-xs" style={{ color: "#6E6A7A" }}>
              &copy; {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
