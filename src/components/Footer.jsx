import { FiArrowUpRight } from "react-icons/fi";
import logo from "../assets/logoak.png";
import { navLinks, siteConfig } from "../Data/portfolioData";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border bg-bg">
      <div className="container-main py-14 md:py-18">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Personal Identity */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              className="inline-flex items-center gap-3 transition-opacity hover:opacity-85"
            >
              <img
                src={logo}
                alt="Avishkar Kakade logo"
                className="h-7 w-auto object-contain"
                width="28"
                height="28"
              />
              <div>
                <p className="text-[15px] font-semibold text-ink">
                  {siteConfig.name}
                </p>
                <p className="text-xs text-muted">{siteConfig.role}</p>
              </div>
            </a>

            <p className="mt-4 text-xs text-subtle">{siteConfig.location}</p>

            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              {siteConfig.email}
              <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              Connect
            </p>
            <ul className="space-y-2.5">
              {siteConfig.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {social.name}
                    <FiArrowUpRight
                      className="h-3 w-3 text-subtle"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/80 pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.name}. Designed &amp; built independently.
          </p>
          <p>Independent Product &amp; Technology Builder</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
