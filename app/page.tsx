import { Hero } from '@/components/home/hero'
import { Certifications, Closing, ExperienceLedger, FieldGuide, MossDivider, SelectedWork } from '@/components/home/sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ExperienceLedger />
      <MossDivider />
      <FieldGuide />
      <Certifications />
      <Closing />
    </>
  )
}
