import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import rizzLogo from "@/assets/title.png";
import { RizzButton } from "@/components/rizz/ui/RizzButton";
import { LanguageSwitcher } from "@/components/rizz/ui/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { localePath } from "@/i18n/locale";
import { RIZZ_CONTACT } from "@/data/rizz-contact";
import { SERVICES_NAV_LINK_EN } from "@/data/rizz-copy-overhaul";
import { useSiteContent } from "@/contexts/SiteContentContext";

export const RizzNav = () => {
  const { urlLocale, dir } = useLanguage();
  const { rizzPage, requirePick } = useSiteContent();
  if (!rizzPage?.nav) throw new Error("Missing required Sanity content: rizzPage.nav");
  const nav = rizzPage.nav;
  // "Services" link added in code for EN until the Sanity nav is updated.
  const sanityLinks = nav.links ?? [];
  const hasServices = sanityLinks.some((l) => l.href === SERVICES_NAV_LINK_EN.href);
  const navLinks =
    urlLocale === "en" && !hasServices
      ? [{ label: { en: SERVICES_NAV_LINK_EN.label }, href: SERVICES_NAV_LINK_EN.href }, ...sanityLinks]
      : sanityLinks;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      dir={dir}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#030712]/90 backdrop-blur-xl border-b border-[#1D2B3E]"
          : "bg-transparent",
      )}
    >
      <div
        className={cn(
          "relative mx-auto flex w-full items-center px-4 sm:px-6 md:px-16 max-w-full transition-all duration-300",
          scrolled ? "h-[64px]" : "h-[120px]",
        )}
      >
        <a
          href={localePath(urlLocale, "#home")}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="relative z-10 flex items-center shrink-0"
        >
          <img
            src={rizzLogo}
            alt={requirePick(nav.logoAlt, "rizzPage.nav.logoAlt")}
            className={cn(
              "w-auto object-contain object-left transition-all duration-300",
              scrolled
                ? "h-11 max-w-[200px] md:h-12 md:max-w-[240px]"
                : "h-14 max-w-[200px] sm:h-16 sm:max-w-[240px] md:h-[72px] md:max-w-[280px]",
            )}
          />
        </a>

        <nav className="pointer-events-none absolute inset-x-0 hidden items-center justify-center gap-8 md:flex">
          {navLinks.map((link, index) => (
            <a
              key={`${link.href ?? "link"}-${index}`}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                if (link.href) handleNavClick(link.href);
              }}
              className="pointer-events-auto text-[#A7B0C0] hover:text-[#F5F7FA] transition-colors text-sm font-medium uppercase tracking-widest"
            >
              {requirePick(link.label, `rizzPage.nav.links[${index}].label`)}
            </a>
          ))}
        </nav>

        <div className="relative z-10 ms-auto flex items-center gap-3">
          <RizzButton
            href={RIZZ_CONTACT.phoneTel}
            variant="outline"
            className="hidden md:inline-flex py-3 px-5 text-[#A7B0C0] hover:text-[#F5F7FA] transition-colors"
          >
            {requirePick(nav.bookCall, "rizzPage.nav.bookCall")}
          </RizzButton>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className="md:hidden text-[#F5F7FA] p-2"
                aria-label={requirePick(nav.openMenu, "rizzPage.nav.openMenu")}
              >
                <Menu size={24} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full bg-[#030712] border-[#1D2B3E] flex flex-col [&>button]:hidden"
            >
              <div className="flex items-center justify-between mb-12">
                <a
                  href={localePath(urlLocale, "#home")}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#home");
                  }}
                  className="flex items-center shrink-0"
                >
                  <img
                    src={rizzLogo}
                    alt={requirePick(nav.logoAlt, "rizzPage.nav.logoAlt")}
                    className="h-14 w-auto max-w-[220px] object-contain object-left sm:h-16"
                  />
                </a>
                <button
                  onClick={() => setOpen(false)}
                  className="text-[#A7B0C0]"
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col gap-6">
                {navLinks.map((link, index) => (
                  <a
                    key={`${link.href ?? "link"}-${index}`}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.href) handleNavClick(link.href);
                    }}
                    className="text-[#F5F7FA] text-2xl font-bold uppercase tracking-wider hover:text-[#FF6A00] transition-colors"
                  >
                    {requirePick(link.label, `rizzPage.nav.links[${index}].label`)}
                  </a>
                ))}
              </nav>
              <div className="mt-auto flex flex-col items-center gap-6 pt-8">
                <LanguageSwitcher
                  className="w-fit shrink-0"
                  onLocaleSwitch={() => setOpen(false)}
                />
                <RizzButton
                  href={RIZZ_CONTACT.phoneTel}
                  variant="outline"
                  className="w-full justify-center py-4"
                >
                  {requirePick(nav.bookCall, "rizzPage.nav.bookCall")}
                </RizzButton>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
