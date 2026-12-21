import { type FormEvent, useState } from 'react';
import { Check, Loader2, AlertCircle, RotateCcw } from 'lucide-react';
import { APPS_SCRIPT_URL } from '../config/siteConfig';

export interface RegistrationPayload {
  nama: string;
  jenjang: 'SD' | 'SMP' | 'Lainnya' | '';
  kontak: string;
  perangkat: 'Laptop' | 'PC' | 'Tablet' | '';
  pengalaman: 'Belum pernah sama sekali' | 'Pernah coba sedikit' | '';
  harapan: string;
}

type FieldErrors = Partial<Record<keyof RegistrationPayload, string>>;

const DEVICE_OPTIONS: Array<{ value: 'Laptop' | 'PC' | 'Tablet'; label: string; hint: string }> = [
  { value: 'Laptop', label: 'Laptop', hint: 'Paling nyaman untuk praktik' },
  { value: 'PC', label: 'PC / Komputer', hint: 'Layar lebih lega' },
  { value: 'Tablet', label: 'Tablet', hint: 'Disarankan pakai keyboard' },
];

const INITIAL_FORM: RegistrationPayload = {
  nama: '',
  jenjang: '',
  kontak: '',
  perangkat: '',
  pengalaman: '',
  harapan: '',
};

function isValidWhatsApp(value: string): boolean {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15 && /^[+\d\s\-()]+$/.test(trimmed);
}

export function RegistrationForm() {
  const [formData, setFormData] = useState<RegistrationPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState<string>('');
  const [usedDemoMode, setUsedDemoMode] = useState<boolean>(false);
  const [submittedRecord, setSubmittedRecord] = useState<RegistrationPayload | null>(null);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (!formData.nama.trim() || formData.nama.trim().length < 2) {
      nextErrors.nama = 'Tolong isi nama lengkap kamu ya.';
    }

    if (!formData.jenjang) {
      nextErrors.jenjang = 'Pilih jenjang kelas terlebih dahulu.';
    }

    if (!formData.kontak.trim()) {
      nextErrors.kontak = 'Isi nomor WhatsApp yang aktif.';
    } else if (!isValidWhatsApp(formData.kontak)) {
      nextErrors.kontak = 'Format nomor kurang tepat. Contoh: 081234567890';
    }

    if (!formData.perangkat) {
      nextErrors.perangkat = 'Pilih perangkat yang akan dipakai saat kelas.';
    }

    if (!formData.pengalaman) {
      nextErrors.pengalaman = 'Pilih pengalaman Google Sites kamu saat ini.';
    }

    return nextErrors;
  };

  const updateField = <K extends keyof RegistrationPayload>(
    key: K,
    value: RegistrationPayload[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`field-${firstKey}`);
      el?.focus();
      return;
    }

    setStatus('submitting');
    setSubmitMessage('');

    const payload: RegistrationPayload = {
      nama: formData.nama.trim(),
      jenjang: formData.jenjang,
      kontak: formData.kontak.trim(),
      perangkat: formData.perangkat,
      pengalaman: formData.pengalaman,
      harapan: formData.harapan.trim(),
    };

    try {
      const endpoint = APPS_SCRIPT_URL.trim();

      if (!endpoint) {
        // Mode uji coba lokal saat URL Google Apps Script belum dipasang di siteConfig.ts
        await new Promise((resolve) => setTimeout(resolve, 650));
        setUsedDemoMode(true);
        setSubmittedRecord(payload);
        setStatus('success');
        return;
      }

      const body = new URLSearchParams({
        timestamp: new Date().toISOString(),
        nama: payload.nama,
        jenjang: payload.jenjang,
        kontak: payload.kontak,
        perangkat: payload.perangkat,
        pengalaman: payload.pengalaman,
        harapan: payload.harapan,
      });

      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: body.toString(),
      });

      setUsedDemoMode(false);
      setSubmittedRecord(payload);
      setStatus('success');
    } catch {
      setStatus('error');
      setSubmitMessage(
        'Maaf, data belum berhasil terkirim. Cek koneksi internet kamu lalu coba kirim ulang ya.'
      );
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setStatus('idle');
    setSubmitMessage('');
    setSubmittedRecord(null);
    setUsedDemoMode(false);
  };

  if (status === 'success' && submittedRecord) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border-[1.5px] border-[#18181B] rounded-xl p-6 sm:p-8"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#FACC15] border-[1.5px] border-[#18181B] text-[#18181B] mb-5">
          <Check className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
        </div>

        <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#18181B]">
          Yeay, pendaftaran diterima!
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#18181B]/75">
          Terima kasih sudah daftar, <strong className="text-[#18181B]">{submittedRecord.nama}</strong>.
          Data kamu sudah kami catat untuk kelas <strong className="text-[#18181B]">Belajar Google Sites dari Nol</strong>.
          Link Google Meet akan dikirimkan ke <strong className="text-[#18181B]">{submittedRecord.kontak}</strong> sebelum kelas dimulai pada Minggu, 27 Desember 2026.
        </p>

        <dl className="mt-6 pt-5 border-t border-[#18181B]/12 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <div>
            <dt className="text-[#18181B]/55">Jenjang</dt>
            <dd className="font-semibold text-[#18181B] mt-0.5">{submittedRecord.jenjang}</dd>
          </div>
          <div>
            <dt className="text-[#18181B]/55">Perangkat</dt>
            <dd className="font-semibold text-[#18181B] mt-0.5">{submittedRecord.perangkat}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[#18181B]/55">Pengalaman Google Sites</dt>
            <dd className="font-semibold text-[#18181B] mt-0.5">{submittedRecord.pengalaman}</dd>
          </div>
        </dl>

        {usedDemoMode && (
          <p className="mt-5 p-3.5 text-xs leading-relaxed bg-[#FAF9F6] border border-[#18181B]/15 rounded-lg text-[#18181B]/75">
            Catatan untuk panitia: formulir saat ini berjalan dalam mode pratinjau karena{' '}
            <code className="font-mono font-medium text-[#18181B]">APPS_SCRIPT_URL</code> di{' '}
            <code className="font-mono font-medium text-[#18181B]">src/config/siteConfig.ts</code> belum diisi.
            Lihat panduan penyambungan ke Google Sheets di bagian bawah halaman.
          </p>
        )}

        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#18181B] bg-[#FAF9F6] border-[1.5px] border-[#18181B]/25 rounded-lg hover:border-[#18181B] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Daftarkan peserta lain
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border-[1.5px] border-[#18181B] rounded-xl p-6 sm:p-8"
      aria-label="Formulir pendaftaran kelas gratis Google Sites"
    >
      <div className="space-y-5">
        {/* Nama Lengkap */}
        <div>
          <label
            htmlFor="field-nama"
            className="block text-sm font-semibold text-[#18181B] mb-1.5"
          >
            Nama Lengkap <span className="text-[#DC2626]" aria-hidden="true">*</span>
          </label>
          <input
            id="field-nama"
            name="nama"
            type="text"
            required
            autoComplete="name"
            placeholder="Contoh: Bima Pratama"
            value={formData.nama}
            onChange={(e) => updateField('nama', e.target.value)}
            aria-invalid={Boolean(errors.nama)}
            aria-describedby={errors.nama ? 'err-nama' : undefined}
            className={`w-full min-h-[44px] px-3.5 py-2.5 text-[15px] text-[#18181B] bg-[#FAF9F6] rounded-lg border transition-colors placeholder:text-[#18181B]/40 focus:outline-none focus:bg-white ${
              errors.nama
                ? 'border-[#DC2626] focus:border-[#DC2626]'
                : 'border-[#18181B]/25 focus:border-[#18181B]'
            }`}
          />
          {errors.nama && (
            <p id="err-nama" role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
              {errors.nama}
            </p>
          )}
        </div>

        {/* Jenjang & Kontak */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="field-jenjang"
              className="block text-sm font-semibold text-[#18181B] mb-1.5"
            >
              Jenjang Kelas <span className="text-[#DC2626]" aria-hidden="true">*</span>
            </label>
            <select
              id="field-jenjang"
              name="jenjang"
              required
              value={formData.jenjang}
              onChange={(e) =>
                updateField('jenjang', e.target.value as RegistrationPayload['jenjang'])
              }
              aria-invalid={Boolean(errors.jenjang)}
              aria-describedby={errors.jenjang ? 'err-jenjang' : undefined}
              className={`w-full min-h-[44px] px-3.5 py-2.5 text-[15px] text-[#18181B] bg-[#FAF9F6] rounded-lg border transition-colors focus:outline-none focus:bg-white ${
                errors.jenjang
                  ? 'border-[#DC2626] focus:border-[#DC2626]'
                  : 'border-[#18181B]/25 focus:border-[#18181B]'
              }`}
            >
              <option value="">Pilih jenjang</option>
              <option value="SD">SD</option>
              <option value="SMP">SMP</option>
              <option value="Lainnya">Lainnya</option>
            </select>
            {errors.jenjang && (
              <p id="err-jenjang" role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                {errors.jenjang}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="field-kontak"
              className="block text-sm font-semibold text-[#18181B] mb-1.5"
            >
              No WhatsApp Aktif <span className="text-[#DC2626]" aria-hidden="true">*</span>
            </label>
            <input
              id="field-kontak"
              name="kontak"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              placeholder="Contoh: 081234567890"
              value={formData.kontak}
              onChange={(e) => updateField('kontak', e.target.value)}
              aria-invalid={Boolean(errors.kontak)}
              aria-describedby={errors.kontak ? 'err-kontak' : 'hint-kontak'}
              className={`w-full min-h-[44px] px-3.5 py-2.5 text-[15px] text-[#18181B] bg-[#FAF9F6] rounded-lg border transition-colors placeholder:text-[#18181B]/40 focus:outline-none focus:bg-white tabular-nums ${
                errors.kontak
                  ? 'border-[#DC2626] focus:border-[#DC2626]'
                  : 'border-[#18181B]/25 focus:border-[#18181B]'
              }`}
            />
            {errors.kontak ? (
              <p id="err-kontak" role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                {errors.kontak}
              </p>
            ) : (
              <p id="hint-kontak" className="mt-1.5 text-xs text-[#18181B]/55">
                Boleh pakai nomor orang tua.
              </p>
            )}
          </div>
        </div>

        {/* Perangkat */}
        <fieldset
          aria-describedby={errors.perangkat ? 'err-perangkat' : undefined}
        >
          <legend className="block text-sm font-semibold text-[#18181B] mb-2">
            Perangkat yang Dipakai <span className="text-[#DC2626]" aria-hidden="true">*</span>
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {DEVICE_OPTIONS.map((opt, idx) => {
              const selected = formData.perangkat === opt.value;
              return (
                <label
                  key={opt.value}
                  htmlFor={idx === 0 ? 'field-perangkat' : `field-perangkat-${opt.value}`}
                  className={`flex flex-col justify-center min-h-[44px] px-3.5 py-3 rounded-lg border-[1.5px] cursor-pointer transition-colors ${
                    selected
                      ? 'bg-[#FACC15]/25 border-[#18181B] text-[#18181B]'
                      : 'bg-[#FAF9F6] border-[#18181B]/18 text-[#18181B]/80 hover:border-[#18181B]/50'
                  }`}
                >
                  <input
                    id={idx === 0 ? 'field-perangkat' : `field-perangkat-${opt.value}`}
                    type="radio"
                    name="perangkat"
                    value={opt.value}
                    checked={selected}
                    onChange={() => updateField('perangkat', opt.value)}
                    className="sr-only"
                  />
                  <span className="text-sm font-semibold flex items-center justify-between gap-2">
                    <span>{opt.label}</span>
                    {selected && (
                      <Check className="w-4 h-4 shrink-0 text-[#18181B]" strokeWidth={2.5} aria-hidden="true" />
                    )}
                  </span>
                  <span className="text-[11px] text-[#18181B]/60 mt-0.5 leading-tight">
                    {opt.hint}
                  </span>
                </label>
              );
            })}
          </div>
          {errors.perangkat && (
            <p id="err-perangkat" role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
              {errors.perangkat}
            </p>
          )}
        </fieldset>

        {/* Pengalaman Google Sites */}
        <div>
          <label
            htmlFor="field-pengalaman"
            className="block text-sm font-semibold text-[#18181B] mb-1.5"
          >
            Pengalaman Google Sites <span className="text-[#DC2626]" aria-hidden="true">*</span>
          </label>
          <select
            id="field-pengalaman"
            name="pengalaman"
            required
            value={formData.pengalaman}
            onChange={(e) =>
              updateField(
                'pengalaman',
                e.target.value as RegistrationPayload['pengalaman']
              )
            }
            aria-invalid={Boolean(errors.pengalaman)}
            aria-describedby={errors.pengalaman ? 'err-pengalaman' : undefined}
            className={`w-full min-h-[44px] px-3.5 py-2.5 text-[15px] text-[#18181B] bg-[#FAF9F6] rounded-lg border transition-colors focus:outline-none focus:bg-white ${
              errors.pengalaman
                ? 'border-[#DC2626] focus:border-[#DC2626]'
                : 'border-[#18181B]/25 focus:border-[#18181B]'
            }`}
          >
            <option value="">Pilih pengalamanmu</option>
            <option value="Belum pernah sama sekali">Belum pernah sama sekali</option>
            <option value="Pernah coba sedikit">Pernah coba sedikit</option>
          </select>
          {errors.pengalaman && (
            <p
              id="err-pengalaman"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#DC2626]"
            >
              {errors.pengalaman}
            </p>
          )}
        </div>

        {/* Harapan */}
        <div>
          <label
            htmlFor="field-harapan"
            className="block text-sm font-semibold text-[#18181B] mb-1.5"
          >
            Harapan ikut kelas ini{' '}
            <span className="font-normal text-[#18181B]/50">(opsional)</span>
          </label>
          <textarea
            id="field-harapan"
            name="harapan"
            rows={3}
            placeholder="Misalnya: pengen bikin web portofolio tugas sekolah atau web hobi gambar..."
            value={formData.harapan}
            onChange={(e) => updateField('harapan', e.target.value)}
            className="w-full px-3.5 py-2.5 text-[15px] text-[#18181B] bg-[#FAF9F6] rounded-lg border border-[#18181B]/25 transition-colors placeholder:text-[#18181B]/40 focus:outline-none focus:border-[#18181B] focus:bg-white resize-y"
          />
        </div>

        {status === 'error' && submitMessage && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#DC2626]/8 border border-[#DC2626]/30 text-sm text-[#18181B]"
          >
            <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{submitMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-[15px] font-bold text-[#18181B] bg-[#FACC15] border-[1.5px] border-[#18181B] rounded-lg hover:bg-[#EAB308] active:translate-y-px disabled:opacity-70 disabled:cursor-not-allowed transition-[background-color,transform,opacity] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Mengirim pendaftaran...</span>
            </>
          ) : (
            <span>Amankan Kursi Gratis</span>
          )}
        </button>

        <p className="text-center text-xs text-[#18181B]/55 leading-relaxed">
          Gratis tanpa biaya apa pun. Link Google Meet dikirimkan sebelum kelas dimulai.
        </p>
      </div>
    </form>
  );
}
