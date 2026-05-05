import { Check } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'

const values = [
  {
    icon: '🌍',
    title: 'Inklusif',
    desc: 'Teknologi untuk semua warga, bukan hanya yang mampu.'
  },
  {
    icon: '📊',
    title: 'Berbasis Data',
    desc: 'Setiap rekomendasi didukung data konsumsi aktual.'
  },
  {
    icon: '🤝',
    title: 'Kolaboratif',
    desc: 'Kekuatan ada pada komunitas yang bergerak bersama.'
  },
  {
    icon: '⚡',
    title: 'Transparan',
    desc: 'Simulasi terbuka, tidak ada biaya tersembunyi.'
  }
]

export default function VisiMisi() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-start">
          
          {/* Left: Visi & Misi */}
          <div className="flex flex-col">
            <ScrollReveal>
              <span className="text-xs font-semibold tracking-widest text-sky-500 uppercase mb-8 block">
                Visi & Misi
              </span>

              <div className="border-l-4 border-sky-500 pl-6 mb-12">
                <h3 className="text-sm font-semibold text-sky-600 uppercase tracking-wide mb-3">Visi</h3>
                <p className="text-xl md:text-2xl font-bold text-gelar-dark leading-snug text-balance">
                  Menjadi platform komunitas terdepan yang mempercepat transisi energi surya di Indonesia melalui kolaborasi warga dan data yang akurat.
                </p>
              </div>

              <div className="space-y-5">
                <h3 className="text-sm font-semibold text-sky-600 uppercase tracking-wide mb-2">Misi</h3>
                {[
                  "Demokratisasi akses energi terbarukan untuk semua lapisan masyarakat",
                  "Menyediakan alat perencanaan panel surya berbasis data konsumsi aktual",
                  "Memfasilitasi pengadaan kolektif untuk menekan biaya instalasi 20–30%",
                  "Mempercepat integrasi net metering PLN di tingkat komunitas",
                  "Membangun fondasi smart energy community menuju micro-grid lokal"
                ].map((misi, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    </div>
                    <p className="text-base text-gelar-body leading-relaxed">{misi}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Nilai */}
          <div className="flex flex-col mt-4 md:mt-0">
            <ScrollReveal delay={0.2}>
              <span className="text-xs font-semibold tracking-widest text-sky-500 uppercase mb-4 block">
                Nilai Kami
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gelar-dark leading-tight mb-10 text-balance">
                Prinsip yang Memandu Setiap Keputusan.
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {values.map((val, idx) => (
                  <div key={idx} className="bg-gelar-bg rounded-2xl p-6 border border-sky-50 hover:border-sky-100 hover:shadow-sm transition-all">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-2xl mb-4">
                      {val.icon}
                    </div>
                    <h4 className="text-base font-bold text-gelar-dark mb-2">{val.title}</h4>
                    <p className="text-sm text-gelar-muted leading-relaxed">{val.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  )
}
