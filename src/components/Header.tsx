import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BRAND_LOGO_URL} from '../data/saramData';

interface HeaderProps {
  onPlanJourneyClick: () => void;
}

const NAV_LINKS = [
  {label: 'Ethos', href: '#ethos'},
  {label: 'Services', href: '#services'},
  {label: 'Destinations', href: '#destinations'},
  {label: 'Process', href: '#process'},
  {label: 'Contact', href: '#contact'},
];

export default function Header({onPlanJourneyClick}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onPlanJourneyClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E0D8] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A] rounded-sm"
        >
          <img
            src={BRAND_LOGO_URL}
            alt="Saram Trails"
            referrerPolicy="no-referrer"
            className="h-9 w-auto rounded object-contain mix-blend-multiply"
          />
          <span className="font-display text-lg font-semibold tracking-tight text-[#171B18] whitespace-nowrap shrink-0">
            Saram Trails
          </span>
        </a>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#565D58] underline-offset-4 transition-colors duration-150 hover:text-[#171B18] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onPlanJourneyClick}
            className="hidden sm:inline-flex whitespace-nowrap shrink-0 items-center justify-center rounded-lg bg-[#C81E5A] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#A01446] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A] focus-visible:ring-offset-2"
          >
            Plan Journey
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E0D8] bg-white text-[#171B18] transition-colors hover:bg-[#F2EFE9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E4E0D8] bg-[#FAF9F6] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#171B18] transition-colors hover:bg-[#F2EFE9]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#C81E5A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A01446]"
            >
              Plan Your Journey
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
