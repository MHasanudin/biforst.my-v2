import { Header } from '@/components/biforst/header'
import { Hero } from '@/components/biforst/hero'
import { About } from '@/components/biforst/about'
import { Specs } from '@/components/biforst/specs'
import { Gallery } from '@/components/biforst/gallery'
import { WhyChoose } from '@/components/biforst/why-choose'
import { ContactForm } from '@/components/biforst/contact-form'
import { Footer } from '@/components/biforst/footer'

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Specs />
      <Gallery />
      <WhyChoose />
      <ContactForm />
      <Footer />
    </main>
  )
}
