import { Container } from "@/components/layout/container";
import { navItems } from "@/components/layout/nav-items";

export function SiteFooter() {
  return (
    <footer className="on-dark border-t border-white/15 bg-ink text-white">
      <Container className="py-12 xl:py-14">
        <div className="grid gap-9 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-5">
            <p className="text-[20px] leading-[1.3] font-semibold tracking-[-0.025em] text-white">
              Monitoring SPPG
            </p>
            <p className="body-small mt-3 max-w-[27rem] text-white/75">
              Halaman informasi untuk rancangan modul kehadiran staf SPPG.
              Kamera aktif setelah izin, dan keputusan kehadiran mengikuti
              sistem.
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="lg:col-span-7 lg:justify-self-end"
          >
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:flex sm:flex-wrap sm:gap-x-6 lg:justify-end">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center rounded-full text-[15px] leading-[1.5] font-medium text-white/80 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-9 flex flex-col gap-3 border-t border-white/15 pt-5 text-[14px] leading-[1.5] text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Monitoring SPPG.</p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center self-start rounded-full font-medium text-white/80 transition-colors duration-200 hover:text-white sm:self-auto"
          >
            Kembali ke atas
          </a>
        </div>
      </Container>
    </footer>
  );
}
