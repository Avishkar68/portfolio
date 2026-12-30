import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiArrowUpRight, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import SectionHeader from "../../components/SectionHeader";
import { projectTypeOptions, siteConfig } from "../../Data/portfolioData";

const Globe = lazy(() => import("../../components/Globe"));

const INITIAL_FORM = {
  name: "",
  email: "",
  projectType: "Website",
  message: "",
};

const Contact = ({ selectedProjectType }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (
      selectedProjectType &&
      projectTypeOptions.includes(selectedProjectType)
    ) {
      setForm((prev) => ({ ...prev, projectType: selectedProjectType }));
    }
  }, [selectedProjectType]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.projectType) next.projectType = "Please choose a project type.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message =
        "Please share a brief note about what you'd like to build (at least 10 characters).";
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFeedback("Please check the highlighted fields below.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const formattedMessage = [
      `Project Type: ${form.projectType}`,
      "",
      "Project Details:",
      form.message.trim(),
    ].join("\n");

    try {
      const response = await emailjs.send(
        siteConfig.emailjs.serviceId,
        siteConfig.emailjs.templateId,
        {
          from_name: form.name.trim(),
          to_name: siteConfig.name,
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          to_email: siteConfig.email,
          project_type: form.projectType,
          message: formattedMessage,
        },
        siteConfig.emailjs.publicKey
      );

      if (response.status >= 200 && response.status < 300) {
        setStatus("success");
        setFeedback(
          "Thank you! Your message was sent. I'll review your project and get back to you shortly."
        );
        setForm({ ...INITIAL_FORM, projectType: form.projectType });
      } else {
        throw new Error("Unexpected response status.");
      }
    } catch {
      setStatus("error");
      setFeedback(
        `Unable to send right now. Please feel free to email me directly at ${siteConfig.email}.`
      );
    }
  };

  const inputClass = (field) =>
    `w-full rounded-sm border bg-bg px-4 py-3 text-[15px] text-ink placeholder:text-subtle transition-colors focus:border-ink focus:outline-none ${
      errors[field] ? "border-accent" : "border-border"
    }`;

  const linkedIn = siteConfig.socials.find((s) => s.name === "LinkedIn");

  return (
    <section id="contact" className="section-shell">
      <div className="container-main">
        <SectionHeader
          eyebrow="Contact"
          title="Have something in mind?"
          description="Tell me a little about your project, and we can figure out the next steps together."
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Simplified Enquiry Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 rounded-sm border border-border bg-surface/80 p-7 md:p-9 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  Your name <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  placeholder="e.g. John Doe"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-err" : undefined}
                  className={inputClass("name")}
                />
                {errors.name && (
                  <p id="contact-name-err" className="mt-1.5 text-xs text-accent">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  Your email <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  placeholder="e.g. john@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-err" : undefined}
                  className={inputClass("email")}
                />
                {errors.email && (
                  <p id="contact-email-err" className="mt-1.5 text-xs text-accent">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-project-type"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
              >
                What do you need help with? <span className="text-accent">*</span>
              </label>
              <select
                id="contact-project-type"
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
                className={`${inputClass("projectType")} cursor-pointer`}
              >
                {projectTypeOptions.map((option) => (
                  <option key={option} value={option} className="bg-surface text-ink">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
              >
                Tell me about your project <span className="text-accent">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What are you looking to build? Any specific ideas, deadlines or questions?"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-err" : undefined}
                className={`${inputClass("message")} resize-y`}
              />
              {errors.message && (
                <p id="contact-message-err" className="mt-1.5 text-xs text-accent">
                  {errors.message}
                </p>
              )}
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2.5 rounded-sm border p-4 text-xs leading-relaxed ${
                  status === "success"
                    ? "border-border-strong bg-bg text-ink"
                    : "border-accent/60 bg-bg text-ink"
                }`}
              >
                {status === "success" ? (
                  <FiCheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                ) : (
                  <FiAlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary w-full px-7 py-3.5 text-[15px] sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-bg/30 border-t-bg"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    Let&apos;s Talk
                    <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </motion.form>

          {/* Globe + Direct Channels Panel */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-sm border border-border bg-surface/70 p-7 md:p-9 lg:col-span-5"
          >
            <div className="flex flex-col items-center">
              <Suspense
                fallback={
                  <div className="aspect-square w-full max-w-[320px] rounded-full border border-border bg-bg" />
                }
              >
                <Globe className="max-w-[320px]" />
              </Suspense>
              <p className="mt-4 text-center font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {siteConfig.globeLocation}
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t border-border/80 pt-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                  Direct Email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-[15px] font-medium text-ink transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                  <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {linkedIn && (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                    LinkedIn
                  </p>
                  <a
                    href={linkedIn.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-[15px] font-medium text-ink transition-colors hover:text-accent"
                  >
                    linkedin.com/in/{linkedIn.handle}
                    <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
