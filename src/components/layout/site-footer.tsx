import { navLinks } from "@/components/layout/nav-links";
import { BrandMark } from "@/components/shared/brand-mark";

const principles = [
  "Izin kamera eksplisit",
  "Biometrik tidak disimpan di browser",
  "Verifikasi diperiksa oleh sistem",
];

function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-forest">
      <div className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark className="size-8 rounded-md" />
              <p className="font-display text-sm font-semibold text-ivory">
                Monitoring SP
              </p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-leaf-mist">
              Presensi staf SP dengan verifikasi identitas wajah. Status
              kehadiran mengikuti hasil pemeriksaan sistem, bukan tebakan
              aplikasi.
            </p>
          </div>

          <nav aria-labelledby="footer-halaman">
            <h2
              id="footer-halaman"
              className="text-[10px] font-semibold uppercase tracking-[0.18em] text-leaf"
            >
              Halaman
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-leaf-mist transition-colors hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-leaf">
              Prinsip
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-leaf-mist">
              {principles.map((principle) => (
                <li key={principle} className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className="mt-[7px] size-1.5 shrink-0 rounded-full bg-leaf/70"
                  />
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-leaf-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© Monitoring SP</p>
          <p>Dibangun untuk operasional SP.</p>
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter };
