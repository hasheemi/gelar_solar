import Link from 'next/link'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ScrollReveal } from '../ScrollReveal'

const faqs = [
  {
    q: "Apakah GELAR gratis digunakan?",
    a: "Ya, GELAR sepenuhnya gratis untuk koordinator wilayah dan warga. Kami tidak memungut biaya apapun untuk penggunaan platform perangkat lunak kami."
  },
  {
    q: "Apakah saya perlu keahlian teknis untuk mendaftar?",
    a: "Tidak sama sekali. Proses pendaftaran dan penggunaan dirancang sangat intuitif untuk semua kalangan. Anda hanya perlu email dan mengetahui daya elektronik yang Anda gunakan."
  },
  {
    q: "Berapa banyak warga yang diperlukan untuk memulai paguyuban?",
    a: "Tidak ada syarat minimum mutlak, namun kami menyarankan minimal 5 rumah untuk mulai melihat manfaat efisiensi pengadaan kolektif."
  },
  {
    q: "Apakah data konsumsi energi saya aman?",
    a: "Sangat aman. Data Anda disimpan di infrastruktur cloud yang terenkripsi dan hanya dapat diakses oleh Anda sendiri dan diagregasi oleh koordinator paguyuban Anda."
  },
  {
    q: "Apakah GELAR terhubung langsung dengan vendor atau PLN?",
    a: "Saat ini GELAR menyediakan alat untuk mempermudah koordinasi, menghasilkan dokumen pengajuan otomatis, dan melakukan simulasi. Namun kontrak negosiasi dan transaksi finansial dilakukan di luar platform langsung antara paguyuban dan pihak ketiga."
  },
  {
    q: "Bagaimana jika koordinator saya tidak aktif?",
    a: "Warga dapat mengajukan pergantian koordinator melalui fitur manajemen paguyuban jika koordinator lama tidak aktif lebih dari periode waktu tertentu."
  }
]

export default function FAQSection() {
  return (
    <section className="py-24 bg-gelar-bg">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Kiri: Sticky Header */}
          <div className="md:col-span-5 md:sticky top-32">
            <ScrollReveal direction="left">
              <span className="text-xs font-semibold tracking-widest text-sky-500 uppercase">
                FAQ
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gelar-dark mt-3 mb-4 leading-tight">
                Pertanyaan yang Sering Ditanyakan.
              </h2>
              <p className="text-sm text-gelar-muted mb-8">
                Tidak menemukan jawaban yang Anda cari? Jangan ragu untuk menghubungi kami.
              </p>
              <Link 
                href="/kontak" 
                className="inline-flex bg-white hover:bg-sky-50 text-sky-700 border border-sky-200 rounded-full px-6 py-3 font-semibold text-sm transition-colors"
              >
                Hubungi Kami
              </Link>
            </ScrollReveal>
          </div>

          {/* Kanan: Accordion */}
          <div className="md:col-span-7">
            <ScrollReveal direction="up" delay={0.2}>
              <Accordion type="single" collapsible className="w-full space-y-4">
                {faqs.map((faq, idx) => (
                  <AccordionItem 
                    key={idx} 
                    value={`item-${idx}`} 
                    className="bg-white border border-sky-100 rounded-2xl px-6 py-2 shadow-sm data-[state=open]:border-sky-300 data-[state=open]:shadow-md transition-all duration-200"
                  >
                    <AccordionTrigger className="text-left text-base font-bold text-gelar-dark hover:text-sky-600 hover:no-underline">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gelar-body leading-relaxed pt-2 pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  )
}
