import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { BulgeBox } from '../components/BulgeBox';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

export function ContactSection({ contact, location }) {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm(INITIAL_FORM);
      setErrors({});
    }, 350);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="09"
          headingId="contact-heading"
          title="Contact"
          subtitle={contact.cta}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-5 flex">
            <BulgeBox
              scale={1.018}
              tilt={1.6}
              className="w-full rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <StaggerContainer stagger={0.07} className="relative z-10 space-y-5">
                <StaggerItem y={10}>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100 hover:underline transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                    {contact.email}
                  </a>
                </StaggerItem>

                <StaggerItem y={10} className="border-t border-zinc-200/80 dark:border-zinc-800/80 pt-4">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Phone</p>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100 hover:underline transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                    {contact.phone}
                  </a>
                </StaggerItem>

                <StaggerItem y={10} className="border-t border-zinc-200/80 dark:border-zinc-800/80 pt-4">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Location</p>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100">
                    <MapPin className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                    {location}
                  </p>
                </StaggerItem>
              </StaggerContainer>

              {(contact.linkedin || contact.instagram) && (
                <div className="relative z-10 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-5">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                    Social Channels
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {contact.linkedin && (
                      <motion.a
                        href={contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                      >
                        LinkedIn
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </motion.a>
                    )}

                    {contact.instagram && (
                      <motion.a
                        href={contact.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                      >
                        Instagram
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </motion.a>
                    )}
                  </div>
                </div>
              )}
            </BulgeBox>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 flex">
            <BulgeBox
              scale={1.012}
              tilt={0}
              className="w-full rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-6 sm:p-8"
            >
              <div className="relative z-10">
                <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.div
                    key="submitted"
                    role="status"
                    aria-live="polite"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-start justify-center py-8"
                  >
                    <motion.span
                      initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    >
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </motion.span>
                    <h3 className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
                      Message Received
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-md leading-relaxed">
                      Thank you for reaching out. Your inquiry has been recorded, and Pranav will respond shortly.
                    </p>
                    <motion.button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-5 py-2 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={handleChange('name')}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          placeholder="Your full name"
                          className={`mt-1.5 block w-full rounded-xl border bg-white dark:bg-zinc-950 px-4 py-2.5 text-sm sm:text-base text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:focus:ring-zinc-100/20 ${
                            errors.name
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-900 dark:focus:border-zinc-100'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={handleChange('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          placeholder="you@example.com"
                          className={`mt-1.5 block w-full rounded-xl border bg-white dark:bg-zinc-950 px-4 py-2.5 text-sm sm:text-base text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:focus:ring-zinc-100/20 ${
                            errors.email
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-900 dark:focus:border-zinc-100'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange('message')}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        placeholder="Share details about a collaboration, speaking invitation or mentorship inquiry..."
                        className={`mt-1.5 block w-full rounded-xl border bg-white dark:bg-zinc-950 px-4 py-2.5 text-sm sm:text-base text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:focus:ring-zinc-100/20 ${
                          errors.message
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-900 dark:focus:border-zinc-100'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <motion.button
                        type="submit"
                        disabled={submitting}
                        whileHover={prefersReducedMotion || submitting ? undefined : { y: -2 }}
                        whileTap={prefersReducedMotion || submitting ? undefined : { scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-zinc-950 dark:bg-zinc-100 px-6 py-2.5 text-sm font-medium text-white dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] shadow-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-60 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100"
                      >
                        {submitting ? 'Sending...' : 'Send Message'}
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </motion.button>
                    </div>
                  </motion.form>
                )}
                </AnimatePresence>
              </div>
            </BulgeBox>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
