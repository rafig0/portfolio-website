import { Hero } from '@/components/home/hero'
import { Certifications, Closing, ExperienceLedger, SelectedWork } from '@/components/home/sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ExperienceLedger />
      <Certifications />
      <Closing />
    </>
  )
}
