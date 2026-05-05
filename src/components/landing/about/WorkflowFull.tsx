import { ArrowRightLeft } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'

const koordinatorSteps = [
  { no: '1', title: 'Registrasi & buat paguyuban', desc: 'Koordinator mendaftar dan membuat ruang lingkup komunitas RT/RW.' },
  { no: '2', title: 'Simulasi ROI awal (proyeksi)', desc: 'Melihat potensi penghematan kasar sebelum data warga masuk.' },
  { no: '3', title: 'Sebarkan kode undangan ke warga', desc: 'Membagikan link/kode unik agar warga bisa bergabung ke paguyuban.' },
  { no: '4', title: 'Pantau progress pengisian data', desc: 'Melihat siapa saja yang sudah atau belum melengkapi data konsumsi.' },
  { no: '5', title: 'Analisis peta GIS + data agregat', desc: 'Menganalisis distribusi beban daya menggunakan peta interaktif.' },
  { no: '6', title: 'Simulasi ROI lanjutan', desc: 'Menghitung penghematan akurat berdasarkan data aktual warga.' },
  { no: '7', title: 'Koordinasi vendor & PLN', desc: 'Mengajukan penawaran kolektif ke vendor lokal dan net metering ke PLN.' },
]

const wargaSteps = [
  { no: '1', title: 'Registrasi & bergabung via kode', desc: 'Warga mendaftar menggunakan kode undangan dari koordinator.' },
  { no: '2', title: 'Lengkapi profil & pin lokasi di peta', desc: 'Menentukan titik rumah untuk pemetaan spasial wilayah.' },
  { no: '3', title: 'Input daftar perangkat elektronik', desc: 'Mencatat daya dan durasi pemakaian alat listrik rumah tangga.' },
  { no: '4', title: 'Lihat rekomendasi panel personal', desc: 'Sistem memberi tahu kapasitas panel yang pas untuk rumah tersebut.' },
  { no: '5', title: 'Pantau status kolektif', desc: 'Melihat progress keseluruhan komunitas dan instruksi dokumen.' },
]

export default function WorkflowFull() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-24">
            <span className="text-xs font-semibold tracking-widest text-sky-500 uppercase">
              Cara Kerja Platform
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gelar-dark mt-3 leading-tight text-balance">
              Dari Nol hingga Panel Terpasang,<br className="hidden md:block"/>Semua Terkoordinasi dalam Satu Platform.
            </h2>
          </div>
        </ScrollReveal>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 lg:gap-32">
          
          {/* Connector Visual (Desktop Only) */}
          <div className="hidden md:flex absolute inset-y-0 left-1/2 -translate-x-1/2 flex-col items-center justify-center">
            <div className="bg-white px-3 py-2 border border-slate-200 rounded-full flex flex-col items-center gap-1 shadow-sm z-10">
              <span className="text-[10px] uppercase tracking-wider font-bold text-gelar-muted">Sinkron</span>
              <ArrowRightLeft className="w-5 h-5 text-sky-400" />
            </div>
          </div>

          {/* Kolom Kiri: Koordinator */}
          <div className="flex flex-col relative">
            <ScrollReveal direction="left">
              <div className="inline-block bg-sky-100 text-sky-700 px-4 py-1.5 rounded-full text-sm font-bold mb-10 w-max shadow-sm">
                Koordinator Wilayah
              </div>
            </ScrollReveal>
            
            <div className="relative border-l-2 border-dashed border-sky-200 ml-4 pl-8 space-y-10">
              {koordinatorSteps.map((step, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1} direction="left">
                  <div className="relative flex gap-5">
                    <div className="absolute -left-[50px] w-8 h-8 rounded-full bg-sky-500 text-white text-sm font-bold flex items-center justify-center shadow-md shadow-sky-500/30">
                      {step.no}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gelar-dark mb-1">{step.title}</h4>
                      <p className="text-sm text-gelar-body leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Warga */}
          <div className="flex flex-col relative mt-8 md:mt-0">
            <ScrollReveal direction="right">
              <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-bold mb-10 w-max shadow-sm">
                Warga
              </div>
            </ScrollReveal>
            
            <div className="relative border-l-2 border-dashed border-emerald-200 ml-4 pl-8 space-y-10">
              {wargaSteps.map((step, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1} direction="right">
                  <div className="relative flex gap-5">
                    <div className="absolute -left-[50px] w-8 h-8 rounded-full bg-emerald-500 text-white text-sm font-bold flex items-center justify-center shadow-md shadow-emerald-500/30">
                      {step.no}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gelar-dark mb-1">{step.title}</h4>
                      <p className="text-sm text-gelar-body leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

        </div>

        {/* Highlight Box */}
        <ScrollReveal delay={0.4} direction="up">
          <div className="mt-20 bg-sky-50 border border-sky-100 rounded-[2rem] p-8 md:p-12 text-center max-w-4xl mx-auto shadow-sm">
            <h3 className="text-xl md:text-2xl font-bold text-gelar-dark text-balance">
              Seluruh data tersinkronisasi secara real-time.
            </h3>
            <p className="text-base text-gelar-body max-w-2xl mx-auto mt-4 leading-relaxed text-balance">
              Setiap update dari warga langsung terlihat di dashboard koordinator. Tidak perlu kirim-kirim file Excel atau rekap manual via WhatsApp.
            </p>
          </div>
        </ScrollReveal>

      </div>
    </section>
  )
}
