import { motion } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import logo from "../../assets/logoak.png";
import { siteConfig } from "../../Data/portfolioData";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-[min(100svh,820px)] w-full items-center pb-12 pt-[92px] md:pb-16 md:pt-[104px]"
    >
      <div className="container-main w-full">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Column (~60%): Identity, Headline, Value Prop & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Availability Badge & Location */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-subtle"
                  aria-hidden="true"
                />
                {siteConfig.availability}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                {siteConfig.location}
              </span>
            </div>

            {/* Oversized Signature Name */}
            <div className="mt-5 md:mt-6">
              <h1 className="select-none text-[clamp(2.5rem,7.2vw,5.8rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-ink">
                <span className="block">{siteConfig.firstName}</span>
                <span className="block text-ink/90">{siteConfig.lastName}</span>
              </h1>
            </div>

            {/* Core Value Proposition */}
            <div className="mt-6 border-t border-border/80 pt-6 md:mt-7 md:pt-7">
              <h2 className="text-[clamp(1.35rem,2.4vw,1.95rem)] font-semibold leading-[1.28] tracking-[-0.02em] text-ink">
                I build websites, apps and software for your business.
              </h2>

              <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.65] text-muted md:text-[16px]">
                Whether you&apos;re starting something new or improving an existing
                business, I can help you build the right digital solution.
              </p>

              {/* CTAs */}
              <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  className="btn-primary w-full sm:w-auto"
                >
                  Let&apos;s Discuss Your Project
                  <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#work"
                  className="btn-secondary w-full sm:w-auto"
                >
                  See My Work
                  <FiArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column (~40%): Visual Portrait Composition & Founder Identity */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center lg:col-span-5 lg:items-end"
          >
            <div className="relative w-full max-w-[380px]">
              {/* Subtle ambient back-glow blending into black */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-2xl bg-gradient-to-b from-accent/10 via-transparent to-transparent opacity-60 blur-xl"
              />

              {/* Portrait Composition Frame */}
              <div className="relative overflow-hidden rounded-sm border border-border/80 bg-[#080808] p-1.5 shadow-2xl">
                {siteConfig.portraitPhoto ? (
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#050505]">
                    <img
                      src={siteConfig.portraitPhoto}
                      alt={siteConfig.name}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                    />
                    {/* Natural Vignette Fade to black background */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
                  </div>
                ) : (
                  /* High-end Architectural Portrait Placeholder (Replaceable) */
                  <div
                    aria-label="Portrait of Avishkar Kakade"
                    className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-sm border border-border/50 bg-gradient-to-b from-[#111111] via-[#090909] to-[#050505] p-6"
                  >
                    {/* Atmospheric radial mask */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.04] via-transparent to-black"
                    />

                    {/* Top status line */}
                    <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                      <span className="flex items-center gap-1.5 text-ink/80">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Founder &amp; Builder
                      </span>
                      <span>Mumbai · India</span>
                    </div>

                    {/* Center Brand Monogram / Silhouette Space */}
                    <div className="relative z-10 my-auto flex flex-col items-center text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-border/80 bg-[#0d0d0d] shadow-inner transition-transform duration-300 hover:scale-105">
                        <img
                          src={logo}
                          alt="Avishkar Kakade monogram"
                          className="h-10 w-auto opacity-85"
                        />
                      </div>
                      <p className="mt-4 text-sm font-semibold tracking-[-0.01em] text-ink">
                        {siteConfig.name}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-muted">
                        Founder &amp; Product Engineer
                      </p>
                    </div>

                    {/* Bottom subtle camera/portrait label */}
                    <div className="relative z-10 border-t border-border/60 pt-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                      Avishkar Kakade · Portrait
                    </div>
                  </div>
                )}
              </div>

              {/* Subtitle Credentials — Developer. Builder. Founder. */}
              <div className="mt-5 space-y-3">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-accent">
                  {siteConfig.heroTagline}
                </p>

                {/* Subtle, clickable live platform credentials */}
                <div className="space-y-2 border-t border-border/80 pt-3">
                  {siteConfig.heroCredentials.map((cred) => (
                    <a
                      key={cred.title}
                      href={cred.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-1 text-[13px] text-muted transition-colors hover:text-ink"
                    >
                      <span className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-border-strong group-hover:bg-accent" />
                        <span className="font-medium text-ink/90 group-hover:text-ink">
                          {cred.title}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-subtle group-hover:text-accent">
                        {cred.badge}
                        <FiExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
