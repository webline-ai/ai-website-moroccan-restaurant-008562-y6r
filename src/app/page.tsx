import Hero from '@/components/sections/home/Hero'
import MenuSection from '@/components/sections/home/MenuSection'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="menu">
        <MenuSection />
      </section>
    </>
  )
}