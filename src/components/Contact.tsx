import {useState, type FormEvent} from 'react';
import {motion} from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {portfolioData} from '../data/portfolioData';

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialValues: FormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject for your inquiry.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export function Contact() {
  const {personal, contact} = portfolioData;
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{
    type: 'sent' | 'error' | 'setup-required';
    message: string;
  } | null>(null);
  const [showSetupInfo, setShowSetupInfo] = useState(false);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (field !== 'website' && errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
    if (submitFeedback) {
      setSubmitFeedback(null);
    }
  };

  const buildMailtoHref = (data: FormValues) => {
    const cleanSubject = encodeURIComponent(data.subject.trim());
    const bodyText = [
      `Name: ${data.fullName.trim()}`,
      `Email: ${data.email.trim()}`,
      '',
      data.message.trim(),
    ].join('\n');
    const cleanBody = encodeURIComponent(bodyText);
    return {
      href: `mailto:${personal.email}?subject=${cleanSubject}&body=${cleanBody}`,
      plainText: `To: ${personal.email}\nSubject: ${data.subject.trim()}\n\n${bodyText}`,
    };
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedMailto(null);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setSubmitFeedback(null);
    setPreparedMailto(null);

    const endpoint = contact.formEndpoint || '/api/contact';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        code?: string;
        message?: string;
      };

      if (response.ok) {
        setValues(initialValues);
        setPreparedSummary(null);
        setSubmitFeedback({
          type: 'sent',
          message:
            payload.message ||
            'Your message was sent and Rahul has been notified via Gmail.',
        });
        return;
      }

      const {href, plainText} = buildMailtoHref(values);
      setPreparedMailto(href);
      setPreparedSummary(plainText);

      if (response.status === 503 && payload.code === 'EMAIL_NOT_CONFIGURED') {
        setShowSetupInfo(true);
        setSubmitFeedback({
          type: 'setup-required',
          message:
            'Automatic Gmail alerts need GMAIL_USER and GMAIL_APP_PASSWORD added in AI Studio Secrets. Meanwhile, you can open a pre-filled email draft below.',
        });
        return;
      }

      setSubmitFeedback({
        type: 'error',
        message:
          payload.message ||
          'Could not deliver the message automatically. You can send it directly using the email button below.',
      });
    } catch {
      const {href, plainText} = buildMailtoHref(values);
      setPreparedMailto(href);
      setPreparedSummary(plainText);
      setSubmitFeedback({
        type: 'error',
        message:
          'Unable to reach the mail server right now. You can send your message directly using the email draft below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium text-cyan-300">Get in Touch</p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {contact.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
              {contact.description}
            </p>

            <div className="mt-8 divide-y divide-slate-800/80 border-y border-slate-800/80">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] text-cyan-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={`mailto:${personal.email}`}
                      className="block truncate text-sm font-medium text-slate-100 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', personal.email)}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-slate-800 bg-[#0B1120] px-2.5 text-xs text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] text-blue-400">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Phone</p>
                    <a
                      href={personal.phoneHref}
                      className="block font-mono text-sm font-medium text-slate-100 tabular-nums transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', personal.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-slate-800 bg-[#0B1120] px-2.5 text-xs text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] text-slate-300">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">LinkedIn</p>
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-100 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
                    >
                      <span className="truncate">
                        linkedin.com/in/rahul-dubey-b87b76229
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* GitHub Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] text-slate-300">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">GitHub</p>
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-100 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
                    >
                      <span className="truncate">github.com/procoderahul</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form with Gmail Alert Backend */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Hidden spam honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => handleChange('website', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-fullname"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'error-fullname' : undefined
                      }
                      className={`mt-2 block h-11 w-full rounded-lg border bg-[#060913] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        errors.fullName
                          ? 'border-rose-500/80'
                          : 'border-slate-800 hover:border-slate-700'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-fullname"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`mt-2 block h-11 w-full rounded-lg border bg-[#060913] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        errors.email
                          ? 'border-rose-500/80'
                          : 'border-slate-800 hover:border-slate-700'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Opportunity, project inquiry, or technical discussion"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'error-subject' : undefined
                    }
                    className={`mt-2 block h-11 w-full rounded-lg border bg-[#060913] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      errors.subject
                        ? 'border-rose-500/80'
                        : 'border-slate-800 hover:border-slate-700'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="error-subject"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share details about the role, project, or question..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'error-message' : undefined
                    }
                    className={`mt-2 block w-full resize-y rounded-lg border bg-[#060913] p-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      errors.message
                        ? 'border-rose-500/80'
                        : 'border-slate-800 hover:border-slate-700'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Verified Delivery or Honest Error / Mailto Fallback */}
                {submitFeedback && (
                  <div
                    role="status"
                    className={`rounded-lg border p-4 text-xs leading-relaxed ${
                      submitFeedback.type === 'sent'
                        ? 'border-cyan-500/40 bg-[#081224] text-cyan-100'
                        : submitFeedback.type === 'setup-required'
                          ? 'border-amber-500/40 bg-amber-950/25 text-amber-100'
                          : 'border-rose-500/40 bg-rose-950/30 text-rose-100'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {submitFeedback.type === 'sent' ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-3">
                        <p>{submitFeedback.message}</p>

                        {preparedMailto && (
                          <div className="flex flex-wrap items-center gap-2.5">
                            <a
                              href={preparedMailto}
                              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-blue-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                            >
                              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Open Email Draft</span>
                            </a>
                            {preparedSummary && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopy('draft', preparedSummary)
                                }
                                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-700 bg-[#060913] px-3 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
                              >
                                {copiedField === 'draft' ? (
                                  <>
                                    <Check className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                                    <span>Draft Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Copy Message Text</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500 active:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] cursor-pointer disabled:opacity-70"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSetupInfo((prev) => !prev)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm cursor-pointer"
                  >
                    <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {showSetupInfo
                        ? 'Hide Gmail alert setup'
                        : 'Gmail alert setup'}
                    </span>
                  </button>
                </div>

                {showSetupInfo && (
                  <div className="rounded-lg border border-slate-800 bg-[#060913] p-4 text-xs leading-relaxed text-slate-400">
                    <p className="font-medium text-slate-200">
                      Activating instant Gmail alerts (owner setup)
                    </p>
                    <ol className="mt-2 list-decimal space-y-1.5 pl-4">
                      <li>
                        Enable 2-Step Verification on your Google account and
                        generate a 16-character App Password in Google Account
                        Security → App Passwords.
                      </li>
                      <li>
                        In AI Studio Settings → Secrets, add{' '}
                        <span className="font-mono text-cyan-300">
                          GMAIL_USER
                        </span>{' '}
                        (<span className="font-mono text-slate-300">{personal.email}</span>)
                        and{' '}
                        <span className="font-mono text-cyan-300">
                          GMAIL_APP_PASSWORD
                        </span>
                        .
                      </li>
                      <li>
                        Every submitted message will then arrive directly in
                        your Gmail inbox with the visitor&apos;s address set as
                        Reply-To.
                      </li>
                    </ol>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
