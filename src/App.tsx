import { Navbar } from './components/Navbar';
import { BrandLogo } from './components/BrandLogo';
import { RegistrationForm } from './components/RegistrationForm';
import { CLASS_INFO_ITEMS } from './config/siteConfig';

export default function App() {
  return (
    <div id="daftar" className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18181B]">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Kolom kiri: Judul ringkas & info jadwal */}
          <aside className="lg:col-span-5 lg:sticky lg:top-8 space-y-6">
            <div>
              <p className="inline-block text-xs font-semibold tracking-tight text-[#18181B] border-b-[3px] border-[#FACC15] pb-1 mb-3">
                Grand Opening • Free Trial Class
              </p>
              <h1
                className="font-display font-bold tracking-[-0.025em] leading-[1.15] text-[#18181B]"
                style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
              >
                Pendaftaran Belajar Google Sites Trial
              </h1>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#18181B]/75">
                Bersama <strong className="font-semibold text-[#18181B]">Muhammad Alif</strong> · Gratis Trial class.
              </p>
            </div>

            <div className="bg-white border-[1.5px] border-[#18181B]/18 rounded-xl overflow-hidden">
              <dl className="divide-y divide-[#18181B]/10">
                {CLASS_INFO_ITEMS.map((item) => {
                  const isFree = item.label === 'Biaya';
                  return (
                    <div
                      key={item.label}
                      className={`px-4 py-3 flex items-baseline justify-between gap-4 text-sm ${
                        isFree ? 'bg-[#FACC15]/20' : ''
                      }`}
                    >
                      <dt className="text-[#18181B]/60 shrink-0">{item.label}</dt>
                      <dd className="font-semibold text-[#18181B] text-right tabular-nums leading-snug">
                        {item.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <p className="text-xs leading-relaxed text-[#18181B]/60">
              Cukup isi formulir di samping. Link Google Meet akan dikirimkan sebelum kelas dimulai.
            </p>
          </aside>

          {/* Kolom kanan: Langsung form pendaftaran */}
          <section className="lg:col-span-7" aria-label="Formulir pendaftaran">
            <RegistrationForm />
          </section>
        </div>
      </main>

      {/* Footer gelap agar logo CekSkill light tampil jelas */}
      <footer className="bg-[#18181B] text-white border-t border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo variant="footer" />
            <span className="text-white/30" aria-hidden="true">·</span>
            <span className="text-sm font-medium text-white/85">
              CekSkill • CekJasa
            </span>
          </div>

          <p className="text-xs sm:text-sm text-white/65">
            Link Google Meet akan dikirimkan sebelum kelas dimulai.
          </p>
        </div>
      </footer>
    </div>
  );
}
