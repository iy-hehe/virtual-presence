import { Container } from "@/components/layout/container";
import { navItems } from "@/components/layout/nav-items";
import { SiteMobileMenu } from "@/components/layout/site-mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="flex h-[72px] items-center justify-between gap-5">
        <a
          href="#top"
          aria-label="Monitoring SPPG, kembali ke awal"
          className="inline-flex min-h-12 shrink-0 items-center rounded-full text-[17px] leading-none font-semibold tracking-[-0.03em] text-ink transition-colors duration-200 hover:text-muted sm:text-[19px]"
        >
          Monitoring SPPG
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1 text-[15px] leading-[1.4] font-medium text-ink underline decoration-transparent underline-offset-[6px] transition-colors duration-200 hover:decoration-ink xl:px-1.5"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:hidden">
          <SiteMobileMenu />
        </div>
      </Container>
    </header>
  );
}
