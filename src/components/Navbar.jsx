import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logoak.png";
import { navLinks, siteConfig } from "../Data/portfolioData";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-border/80 bg-bg/95 backdrop-blur-md"
            : "border-b border-transparent bg-bg/50 backdrop-blur-[2px]"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="container-main flex h-[72px] items-center justify-between"
        >
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
            aria-label="Avishkar Kakade — Home"
          >
            <img
              src={logo}
              alt="Avishkar Kakade logo"
              className="h-7 w-auto object-contain"
              width="28"
              height="28"
            />
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
              Avishkar Kakade
            </span>
          </a>

          {/* Desktop nav links: Services | Work | About | Contact */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-[14px] font-medium text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3.5">
            <a href="#contact" className="btn-primary hidden sm:inline-flex px-5 py-2.5 text-[13px]">
              Let&apos;s Talk
              <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-ink transition-colors hover:border-border-strong md:hidden"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? (
                <FiX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <FiMenu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-bg/98 px-6 pt-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between border-b border-border pb-5">
              <a
                href="#hero"
                onClick={handleLinkClick}
                className="flex items-center gap-2.5"
              >
                <img
                  src={logo}
                  alt="Avishkar Kakade logo"
                  className="h-7 w-auto object-contain"
                />
                <span className="text-[15px] font-semibold text-ink">
                  Avishkar Kakade
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-ink"
                aria-label="Close navigation menu"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="text-2xl font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto pb-10 pt-6">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="btn-primary w-full py-3.5 text-center text-sm"
              >
                Let&apos;s Talk
                <FiArrowUpRight className="h-4 w-4 ml-1.5" aria-hidden="true" />
              </a>

              <p className="mt-5 text-xs text-subtle text-center">
                {siteConfig.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
