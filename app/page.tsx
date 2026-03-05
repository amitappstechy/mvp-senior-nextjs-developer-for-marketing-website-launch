import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "CertFocus by Vertikal — Certificate of Insurance Management for B2B SaaS",
  description:
    "CertFocus automates certificate of insurance tracking, vendor compliance, and risk management so your team can focus on what matters. Purpose-built for B2B enterprises.",
  openGraph: {
    title: "CertFocus by Vertikal — Certificate of Insurance Management",
    description:
      "Automate COI tracking, vendor compliance, and risk workflows. Built for mid-market and enterprise operations teams.",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "CertFocus",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "CertFocus — Certificate of Insurance Management Platform",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CertFocus by Vertikal — COI Management Platform",
    description:
      "Automate certificate of insurance tracking and vendor compliance for enterprise operations teams.",
    images: [`${process.env.NEXT_PUBLIC_SITE_URL}/og-image.png`],
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${process.env.NEXT_PUBLIC_SITE_URL}/#organization`,
      name: "Vertikal",
      url: process.env.NEXT_PUBLIC_SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/logo.png`,
        width: 180,
        height: 40,
      },
      sameAs: [
        "https://www.linkedin.com/company/vertikal",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/contact`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${process.env.NEXT_PUBLIC_SITE_URL}/#website`,
      url: process.env.NEXT_PUBLIC_SITE_URL,
      name: "CertFocus by Vertikal",
      description:
        "Certificate of insurance management and vendor compliance automation platform for B2B enterprises.",
      publisher: {
        "@id": `${process.env.NEXT_PUBLIC_SITE_URL}/#organization`,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${process.env.NEXT_PUBLIC_SITE_URL}/#product`,
      name: "CertFocus",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/contact`,
      },
      description:
        "Automated certificate of insurance tracking, vendor compliance management, and risk workflow platform.",
    },
  ],
};

const features = [
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 01.75 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-2.804-.964-5.39-2.567-7.388M12 2.25V4.5"
        />
      </svg>
    ),
    title: "Automated COI Tracking",
    description:
      "Eliminate manual follow-ups. CertFocus automatically requests, collects, and validates certificates of insurance from every vendor — on your schedule.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        />
      </svg>
    ),
    title: "Real-Time Compliance Alerts",
    description:
      "Know before you're exposed. Get instant notifications when a certificate expires, coverage lapses, or a vendor falls out of compliance.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-1.5-3.75"
        />
      </svg>
    ),
    title: "Centralised Vendor Portal",
    description:
      "One place for every vendor, every document, every status. Your team sees the full picture at a glance — no more spreadsheets or email chains.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"
        />
      </svg>
    ),
    title: "Audit-Ready Reporting",
    description:
      "Generate compliance reports for any time period in seconds. Prove due diligence to auditors, insurers, and leadership without scrambling for data.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
        />
      </svg>
    ),
    title: "Native Integrations",
    description:
      "Connect CertFocus to your existing procurement, ERP, or project management tools. Pre-built integrations with Procore, Sage, and more.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
        />
      </svg>
    ),
    title: "Enterprise-Grade Security",
    description:
      "SOC 2 Type II compliant. Role-based access controls, SSO support, and a full audit trail so your security team stays comfortable.",
  },
];

const testimonials = [
  {
    quote:
      "CertFocus cut our compliance review time by 70%. What used to take our team a full week every quarter now runs automatically in the background.",
    author: "Sarah M.",
    role: "VP of Operations",
    company: "Regional Construction Group",
    initials: "SM",
  },
  {
    quote:
      "We manage over 400 vendors across three states. CertFocus is the only platform that gave us real visibility into where we were exposed — before an incident, not after.",
    author: "James R.",
    role: "Director of Risk Management",
    company: "National Property Services",
    initials: "JR",
  },
  {
    quote:
      "The onboarding was painless and the ROI was immediate. Our insurance broker actually complimented us on our compliance posture after we switched.",
    author: "Linda T.",
    role: "Chief Compliance Officer",
    company: "Midwest Facilities Management",
    initials: "LT",
  },
];

const stats = [
  { value: "400+", label: "Enterprise clients" },
  { value: "2M+", label: "Certificates managed" },
  { value: "70%", label: "Reduction in manual review time" },
  { value: "99.9%", label: "Platform uptime SLA" },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main>
        {/* ── Hero ──────────────────────────────────────────────────── */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-24 pt-20 sm:pb-32 sm:pt-28"
        >
          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
            aria-hidden="true"
          />

          {/* Decorative glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-300">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
                Purpose-built for operations and risk teams
              </div>

              <h1
                id="hero-heading"
                className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                Certificate of Insurance Management,{" "}
                <span className="text-blue-400">Finally Automated</span>
              </h1>

              <p className="mt-6 text-lg leading-8 text-slate-300 sm:text-xl">
                CertFocus eliminates the spreadsheets, email chains, and compliance gaps that put
                your business at risk. Track every vendor COI automatically — and always know
                where you stand.
              </p>

              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/contact"
                  className="w-full rounded-lg bg-blue-600 px-8 py-3.5 text-center text-base font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-auto"
                >
                  Request a Demo
                </Link>
                <Link
                  href="#features"
                  className="w-full rounded-lg border border-slate-600 bg-transparent px-8 py-3.5 text-center text-base font-semibold text-slate-200 transition-colors duration-150 hover:border-slate-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 sm:w-auto"
                >
                  See how it works
                </Link>
              </div>

              <p className="mt-4 text-sm text-slate-400">
                No credit card required &middot; Onboarding in under 48 hours
              </p>
            </div>

            {/* Hero image / dashboard mockup placeholder */}
            <div className="mx-auto mt-16 max-w-5xl">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-800/60 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-red-400/70" aria-hidden="true" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400/70" aria-hidden="true" />
                  <span className="h-3 w-3 rounded-full bg-green-400/70" aria-hidden="true" />
                  <span className="ml-4 text-xs text-slate-400">CertFocus — Vendor Compliance Dashboard</span>
                </div>
                <div className="p-6 sm:p-8">
                  {/* Simulated dashboard rows */}
                  <div className="space-y-3">
                    {[
                      { name: "Acme Construction LLC", status: "Compliant", expiry: "Mar 2027", color: "text-green-400 bg-green-400/10" },
                      { name: "Summit Electrical Services", status: "Expiring Soon", expiry: "Apr 2026", color: "text-yellow-400 bg-yellow-400/10" },
                      { name: "Pinnacle Roofing Co.", status: "Compliant", expiry: "Jan 2027", color: "text-green-400 bg-green-400/10" },
                      { name: "Metro HVAC Partners", status: "Lapsed", expiry: "Nov 2025", color: "text-red-400 bg-red-400/10" },
                      { name: "Clearwater Plumbing Inc.", status: "Compliant", expiry: "Jun 2027", color: "text-green-400 bg-green-400/10" },
                    ].map((vendor) => (
                      <div
                        key={vendor.name}
                        className="flex items-center justify-between rounded-lg bg-slate-700/50 px-4 py-3"
                      >
                        <span className="text-sm font-medium text-slate-200">{vendor.name}</span>
                        <div className="flex items-center gap-4">
                          <span className="hidden text-xs text-slate-400 sm:block">Expires {vendor.expiry}</span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${vendor.color}`}
                          >
                            {vendor.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats bar ─────────────────────────────────────────────── */}
        <section aria-label="Key metrics" className="bg-blue-600 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <dl className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-sm font-medium text-blue-100">{stat.label}</dt>
                  <dd className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Features ──────────────────────────────────────────────── */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="bg-white py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-base font-semibold leading-7 text-blue-600">
                Everything you need
              </p>
              <h2
                id="features-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              >
                Stop chasing certificates. Start managing risk.
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                CertFocus gives operations and risk teams a single platform to automate compliance
                workflows — from initial COI requests to renewal reminders and audit reports.
              </p>
            </div>

            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3">
                {features.map((feature) => (
                  <div key={feature.title} className="relative flex flex-col">
                    <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                      <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-blue-600 text-white">
                        {feature.icon}
                      </div>
                      {feature.title}
                    </dt>
                    <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                      <p className="flex-auto">{feature.description}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ── Social proof / Testimonials ───────────────────────────── */}
        <section
          aria-labelledby="testimonials-heading"
          className="bg-slate-50 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-base font-semibold leading-7 text-blue-600">
                Trusted by operations leaders
              </p>
              <h2
                id="testimonials-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              >
                The teams who switched don&apos;t go back
              </h2>
            </div>

            <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.author}
                  className="flex flex-col justify-between rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
                >
                  <blockquote className="text-base leading-7 text-slate-700">
                    <p>&ldquo;{testimonial.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-x-4">
                    <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                      {testimonial.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{testimonial.author}</div>
                      <div className="text-sm leading-6 text-slate-500">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ──────────────────────────────────────────── */}
        <section
          aria-labelledby="how-it-works-heading"
          className="bg-white py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <p className="text-base font-semibold leading-7 text-blue-600">Simple by design</p>
              <h2
                id="how-it-works-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              >
                Up and running in 48 hours
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                We handle the onboarding. You handle the decisions. CertFocus fits into your
                existing workflow — not the other way around.
              </p>
            </div>

            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
              <ol className="space-y-10" role="list">
                {[
                  {
                    step: "01",
                    title: "Import your vendor list",
                    description:
                      "Upload a CSV or connect your existing procurement system. CertFocus ingests your vendor data and sends initial COI requests automatically.",
                  },
                  {
                    step: "02",
                    title: "Set your compliance requirements",
                    description:
                      "Define the coverage types, limits, and additional insured requirements for each vendor category. Templates get you started in minutes.",
                  },
                  {
                    step: "03",
                    title: "Let the platform work",
                    description:
                      "CertFocus tracks expiry dates, sends renewal reminders, flags non-compliant vendors, and keeps your dashboard current — automatically.",
                  },
                  {
                    step: "04",
                    title: "Report with confidence",
                    description:
                      "Pull audit-ready compliance reports on demand. Share live dashboards with leadership or your broker — no data prep required.",
                  },
                ].map((item) => (
                  <li key={item.step} className="flex gap-x-6">
                    <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                      {item.step}
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="text-base font-semibold leading-7 text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base leading-7 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────── */}
        <section
          aria-labelledby="cta-heading"
          className="bg-blue-600 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="cta-heading"
                className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Ready to close your compliance gaps?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
                Join 400+ operations teams who trust CertFocus to keep their vendor risk under
                control — without the manual effort.
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/contact"
                  className="w-full rounded-lg bg-white px-8 py-3.5 text-center text-base font-semibold text-blue-600 shadow-sm transition-colors duration-150 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                >
                  Request a Demo
                </Link>
                <Link
                  href="/contact"
                  className="w-full rounded-lg border border-white/40 bg-transparent px-8 py-3.5 text-center text-base font-semibold text-white transition-colors duration-150 hover:border-white/70 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                >
                  Talk to sales
                </Link>
              </div>
              <p className="mt-4 text-sm text-blue-200">
                SOC 2 Type II compliant &middot; Enterprise SSO available &middot; Dedicated onboarding
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}