export function HeroVisual() {
  return (
    <div className="mx-auto w-full max-w-[520px] rounded-[32px] bg-ink p-6 text-white sm:p-8 lg:max-w-none">
      <div>
        <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
          Di perangkat ini
        </p>
        <p className="mt-2 text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-white">
          Kamera menunggu izin Anda. Foto diperiksa sebelum dikirim.
        </p>
      </div>

      <div aria-hidden="true" className="flex items-center gap-3 py-6">
        <span className="h-px flex-1 bg-white/20" />
        <span className="text-[12px] leading-none font-semibold whitespace-nowrap text-white/65">
          Garis keputusan
        </span>
        <span className="h-px flex-1 bg-white/20" />
      </div>

      <div>
        <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
          Di sistem
        </p>
        <p className="mt-2 text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-white">
          Sistem mencocokkan foto dan menetapkan kehadiran.
        </p>
      </div>
    </div>
  );
}
