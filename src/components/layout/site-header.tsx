import { Container } from "@/components/layout/container";
import { navItems } from "@/components/layout/nav-items";
import { SiteMobileMenu } from "@/components/layout/site-mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night">
      <Container className="flex h-20 items-center justify-between gap-6">
        <a
          href="#top"
          className="inline-flex min-h-11 shrink-0 items-center rounded-md text-[20px] leading-none font-medium tracking-[-0.03em] text-white transition-colors duration-200 hover:text-teal active:text-teal"
        >
          Monitoring SPPG
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-[16px] leading-[1.6] text-white/75 transition-colors duration-200 hover:text-white active:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#alur-presensi"
            className="hidden h-12 items-center justify-center rounded-md bg-teal px-4 text-[16.5px] leading-[1.6] text-night transition-colors duration-200 hover:bg-teal-hover active:bg-teal-press lg:inline-flex"
          >
            Baca alur presensi
          </a>
          <div className="md:hidden">
            <SiteMobileMenu />
          </div>
        </div>
      </Container>
    </header>
  );
}
