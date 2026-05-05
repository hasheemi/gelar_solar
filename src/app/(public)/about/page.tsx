import type { Metadata } from 'next'
import AboutHero from '@/components/landing/about/AboutHero'
import VisiMisi from '@/components/landing/about/VisiMisi'
import TeamSection from '@/components/landing/about/TeamSection'
import WorkflowFull from '@/components/landing/about/WorkflowFull'
import FAQSection from '@/components/landing/about/FAQSection'

export const metadata: Metadata = {
  title: 'Tentang GELAR — Visi, Misi & Tim',
  description: 'Kenali lebih jauh GELAR — platform komunitas energi surya dari Tim GenSos ITS untuk IYREF 2026.',
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <VisiMisi />
      <TeamSection />
      <WorkflowFull />
      <FAQSection />
    </>
  )
}
