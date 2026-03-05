import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | CertFocus by Vertikal",
  description:
    "Get in touch with the CertFocus team. Whether you have a question about our B2B SaaS platform or want to request a demo, we'd love to hear from you.",
  openGraph: {
    title: "Contact Us | CertFocus by Vertikal",
    description:
      "Get in touch with the CertFocus team. Whether you have a question about our B2B SaaS platform or want to request a demo, we'd love to hear from you.",
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/contact`,
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Contact CertFocus by Vertikal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | CertFocus by Vertikal",
    description:
      "Get in touch with the CertFocus team. Whether you have a question about our B2B SaaS platform or want to request a demo, we'd love to hear from you.",
    images: [`${process.env.NEXT_PUBLIC_SITE_URL}/og-image.png`],
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <main>
      {/* Page header */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-100 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-primary mb-4">
            Get in touch
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Let&apos;s talk about your needs
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto">
            Whether you&apos;re evaluating CertFocus, have a question about our
            platform, or want to see a live demo — fill out the form below and
            our team will respond within one business day.
          </p>
        </div>
      </section>

      {/* Form + supporting info */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
            {/* Left: contact details */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-4">
                  Why companies choose CertFocus
                </h2>
                <ul className="space-y-3 text-slate-600">
                  {[
                    "Automated certificate of insurance tracking",
                    "Real-time compliance dashboards",
                    "Vendor portal with self-serve uploads",
                    "Enterprise integrations & API access",
                    "Dedicated onboarding and support team",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand-primary/10 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <svg
                          className="w-3 h-3 text-brand-primary"
                          fill="currentColor"
                          viewBox="0 0 12 12"
                        >
                          <path d="M3.72 8.47L1.28 6.03a.75.75 0 00-1.06 1.06l3 3a.75.75 0 001.06 0l6-6a.75.75 0 00-1.06-1.06L3.72 8.47z" />
                        </svg>
                      </span>
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Email
                  </h3>
                  <a
                    href="mailto:hello@vertikal.com"
                    className="text-brand-primary hover:underline text-sm transition-colors"
                  >
                    hello@vertikal.com
                  </a>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Headquarters
                  </h3>
                  <address className="not-italic text-sm text-slate-600 leading-relaxed">
                    Plainview, NY
                    <br />
                    United States
                  </address>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Response time
                  </h3>
                  <p className="text-sm text-slate-600">
                    Within 1 business day
                  </p>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact CertFocus by Vertikal",
            url: `${process.env.NEXT_PUBLIC_SITE_URL}/contact`,
            description:
              "Contact the CertFocus team for questions, demo requests, or platform inquiries.",
            mainEntity: {
              "@type": "Organization",
              name: "Vertikal",
              url: process.env.NEXT_PUBLIC_SITE_URL,
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: "hello@vertikal.com",
                availableLanguage: "English",
              },
            },
          }),
        }}
      />
    </main>
  );
}