import { Container } from "@/components/layout/container";
import { navItems } from "@/components/layout/nav-items";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-night">
      <Container className="py-12 xl:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-[32px] leading-[1.18] font-medium tracking-[-0.03em] text-white">
              Monitoring <span className="text-teal">SPPG.</span>
            </p>
            <p className="mt-4 max-w-md text-[16px] leading-[1.5] text-white/70">
              Platform pemantauan operasional SPPG. Modul pertama mencatat
              presensi staf dengan verifikasi wajah, dan status kehadiran
              mengikuti keputusan backend.
            </p>
          </div>

          <div className="lg:col-span-7 lg:justify-self-end">
            <nav aria-label="Navigasi footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-1 lg:justify-end">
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
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[16px] leading-[1.34] text-white/65">
            © 2026 Monitoring SPPG.
          </p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center self-start rounded-md text-[16px] leading-[1.6] text-white/75 transition-colors duration-200 hover:text-white active:text-white sm:self-auto"
          >
            Kembali ke atas
          </a>
        </div>
      </Container>
    </footer>
  );
}
