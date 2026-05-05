import { ScrollReveal } from '../ScrollReveal'

const team = [
  {
    nama: 'Ahmad Tzaqib Abrar',
    peran: 'Lead Developer',
    prodi: 'Teknologi Informasi',
    initial: 'AA'
  },
  {
    nama: 'Hasheemi Rafsanjani',
    peran: 'UI/UX Designer',
    prodi: 'Sistem Informasi',
    initial: 'HR'
  },
  {
    nama: 'Iqbal Ammar Jasir',
    peran: 'Backend & Data Engineer',
    prodi: 'Informatika',
    initial: 'IJ'
  },
  {
    nama: 'Muhammad Fajrul Hakam',
    peran: 'Business & Strategy',
    prodi: 'Manajemen Bisnis',
    initial: 'MH'
  }
]

export default function TeamSection() {
  return (
    <section className="py-20 bg-gelar-surface border-y border-slate-200/50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-widest text-sky-500 uppercase">
              Tim GenSos
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gelar-dark mt-3">
              Orang-orang di Balik GELAR.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {team.map((member, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="flex flex-col items-center text-center group cursor-default">
                <div className="w-full max-w-[240px] aspect-square rounded-3xl bg-sky-100 flex items-center justify-center overflow-hidden relative shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300">
                  {/* Placeholder Avatar - since we don't have photos yet */}
                  <span className="text-5xl font-bold text-sky-700/30 font-display tracking-tighter">
                    {member.initial}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-lg font-bold text-gelar-dark mt-6">{member.nama}</h3>
                <p className="text-sm font-medium text-sky-600 mt-1">{member.peran}</p>
                <p className="text-xs text-gelar-faint mt-1.5">{member.prodi}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
