import { useState } from "react";
import { Link, NavLink as RouterNavLink } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";
import { NAV_LINKS_BY_LOCALE, SITE_CONFIG_BY_LOCALE, whatsappUrl } from "@/constants";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { locale, t } = useLocale();
  const navLinks = NAV_LINKS_BY_LOCALE[locale];
  const siteConfig = SITE_CONFIG_BY_LOCALE[locale];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-alpha-400 bg-background-100/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-300 items-center justify-between px-6">
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="font-mono text-sm font-medium tracking-tight text-gray-1000">
          {siteConfig.initials}
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <RouterNavLink
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    "rounded-sm px-3 py-2 font-sans text-sm text-gray-900 transition-colors hover:text-gray-1000",
                    isActive && "text-gray-1000",
                  )
                }>
                {link.label}
              </RouterNavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={whatsappUrl(t.common.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 items-center gap-1.5 rounded-sm bg-gray-1000 px-3 font-sans text-sm font-medium text-background-100 transition-opacity hover:opacity-85">
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
            WhatsApp
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            aria-label={isMenuOpen ? t.common.closeMenu : t.common.openMenu}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center rounded-sm text-gray-1000 hover:bg-gray-100">
            {isMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {isMenuOpen && (
        <ul className="flex flex-col border-t border-gray-alpha-400 bg-background-100 px-6 py-2 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <RouterNavLink
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "block rounded-sm px-2 py-3 font-sans text-sm text-gray-900",
                    isActive && "text-gray-1000",
                  )
                }>
                {link.label}
              </RouterNavLink>
            </li>
          ))}
          <li>
            <a
              href={whatsappUrl(t.common.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-2 rounded-sm px-2 py-3 font-sans text-sm font-medium text-gray-1000">
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              {t.common.whatsappConsult}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
