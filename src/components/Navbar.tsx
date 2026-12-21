import { BrandLogo } from './BrandLogo';

export function Navbar() {
  return (
    <header className="bg-[#18181B] border-b border-white/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#daftar"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
          aria-label="CekSkill"
        >
          <BrandLogo variant="header" />
        </a>

        <p className="text-xs sm:text-sm font-medium text-white/80 whitespace-nowrap shrink-0 tabular-nums">
          Free Trial Class · CekJasa
        </p>
      </div>
    </header>
  );
}
