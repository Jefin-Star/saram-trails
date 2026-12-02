import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Twitter,
} from 'lucide-react';
import {BRAND_LOGO_URL, CONTACT_INFO} from '../data/saramData';

export default function ContactFooterSection() {
  return (
    <>
      {/* Section 7: Contact Us */}
      <section id="contact" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C81E5A]">Contact Us</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171B18] [text-wrap:balance] sm:text-4xl">
              Connect Directly with Saram Trails, Kochi
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#565D58]">
              Reach our travel coordination desk directly over WhatsApp, email,
              or social channels for swift route guidance and custom quotes.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Contact Channels Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-xl border border-[#E4E0D8] bg-[#FAF9F6] p-6 transition-colors hover:border-[#0B3B2E]"
              >
                <MessageCircle
                  className="h-5 w-5 text-[#0B3B2E]"
                  aria-hidden="true"
                />
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#565D58]">
                    WhatsApp Number
                  </p>
                  <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[#171B18]">
                    {CONTACT_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex flex-col justify-between rounded-xl border border-[#E4E0D8] bg-[#FAF9F6] p-6 transition-colors hover:border-[#C81E5A]"
              >
                <Mail className="h-5 w-5 text-[#C81E5A]" aria-hidden="true" />
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#565D58]">Email</p>
                  <p className="mt-1 break-all text-base font-semibold text-[#171B18]">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-xl border border-[#E4E0D8] bg-[#FAF9F6] p-6 transition-colors hover:border-[#C81E5A]"
              >
                <Instagram
                  className="h-5 w-5 text-[#C81E5A]"
                  aria-hidden="true"
                />
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#565D58]">
                    Instagram
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#171B18]">
                    {CONTACT_INFO.instagramHandle}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-xl border border-[#E4E0D8] bg-[#FAF9F6] p-6 transition-colors hover:border-[#0B3B2E]"
              >
                <Facebook
                  className="h-5 w-5 text-[#0B3B2E]"
                  aria-hidden="true"
                />
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#565D58]">Facebook</p>
                  <p className="mt-1 text-base font-semibold text-[#171B18]">
                    {CONTACT_INFO.facebookName}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.xHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-xl border border-[#E4E0D8] bg-[#FAF9F6] p-6 transition-colors hover:border-[#171B18]"
              >
                <Twitter
                  className="h-5 w-5 text-[#171B18]"
                  aria-hidden="true"
                />
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#565D58]">
                    X (Twitter)
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#171B18]">
                    {CONTACT_INFO.xHandle}
                  </p>
                </div>
              </a>

              <div className="flex flex-col justify-between rounded-xl border border-[#E4E0D8] bg-[#FAF9F6] p-6">
                <MapPin
                  className="h-5 w-5 text-[#0B3B2E]"
                  aria-hidden="true"
                />
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#565D58]">
                    Office Location
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#171B18]">
                    {CONTACT_INFO.officeLocation}
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map of Kochi, Kerala */}
            <div className="overflow-hidden rounded-xl border border-[#E4E0D8] bg-[#F2EFE9] lg:col-span-6 min-h-[340px]">
              <iframe
                title="Saram Trails — Kochi, Kerala, India Map"
                src="https://maps.google.com/maps?q=Kochi,Kerala,India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Quiet Editorial Footer */}
      <footer className="border-t border-[#E4E0D8] bg-[#072920] text-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            {/* Brand & Tagline */}
            <div className="max-w-sm">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND_LOGO_URL}
                  alt="Saram Trails logo"
                  referrerPolicy="no-referrer"
                  className="h-11 w-auto rounded bg-white p-1 object-contain"
                />
                <div>
                  <p className="font-display text-xl font-semibold tracking-tight text-white">
                    SARAM TRAILS
                  </p>
                  <p className="text-xs font-medium text-[#F5C2D3]">
                    Travel Designed with Respect &amp; Care
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                Professionally managed chauffeur travel, spiritual pilgrimage
                circuits, Kerala holidays, and global tours coordinated from
                Kochi, Kerala.
              </p>
            </div>

            {/* Quick Navigation Links */}
            <div>
              <p className="text-xs font-semibold text-white/60">Navigation</p>
              <nav
                aria-label="Footer navigation"
                className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85"
              >
                <a href="#top" className="hover:text-white hover:underline">
                  Home
                </a>
                <a href="#ethos" className="hover:text-white hover:underline">
                  Who We Are
                </a>
                <a href="#services" className="hover:text-white hover:underline">
                  Services
                </a>
                <a
                  href="#destinations"
                  className="hover:text-white hover:underline"
                >
                  Destinations
                </a>
                <a href="#process" className="hover:text-white hover:underline">
                  4-Step Process
                </a>
                <a href="#enquiry" className="hover:text-white hover:underline">
                  Enquiry Form
                </a>
                <a href="#contact" className="hover:text-white hover:underline">
                  Contact
                </a>
              </nav>
            </div>

            {/* Social Media Links */}
            <div>
              <p className="text-xs font-semibold text-white/60">
                Connect With Us
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Saram Trails"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/90 transition-colors hover:border-white hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saram Trails Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/90 transition-colors hover:border-white hover:bg-white/10"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saram Trails Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/90 transition-colors hover:border-white hover:bg-white/10"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.xHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saram Trails X Twitter"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/90 transition-colors hover:border-white hover:bg-white/10"
                >
                  <Twitter className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  aria-label="Email Saram Trails"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/90 transition-colors hover:border-white hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/15 pt-6 text-xs text-white/70">
            <p>
              &copy; 2026 Saram Trails. All Rights Reserved. | Kochi, Kerala,
              India
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
