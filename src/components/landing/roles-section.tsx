import { Container } from "@/components/layout/container";

const roles = ["Kepala SPPG", "Ahli gizi", "Akuntan"] as const;

export function RolesSection() {
  return (
    <section
      className="section-space bg-night"
      aria-labelledby="peran-title"
    >
      <Container>
        <div className="rounded-md bg-overlay p-6 sm:p-10 xl:p-14">
          <p className="text-[16px] leading-[1.6] font-medium text-teal">
            Pengguna
          </p>
          <h2
            id="peran-title"
            className="mt-4 max-w-[24em] text-[30px] leading-[1.18] font-medium tracking-[-0.03em] text-white text-balance md:text-[32px]"
          >
            Dipakai bersama oleh Kepala SPPG, ahli gizi, dan akuntan.
          </h2>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-[1.6] text-white/70">
            Hak akses dan kewenangan tiap peran mengikuti model otorisasi
            backend.
          </p>

          <ul className="mt-10 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
            {roles.map((role) => (
              <li
                key={role}
                className="text-[19px] leading-[1.3] font-medium text-white md:text-[20px]"
              >
                {role}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
