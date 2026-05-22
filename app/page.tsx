import Hero            from '@/components/Hero'
import Features        from '@/components/Features'
import ProductInAction from '@/components/ProductInAction'
import Pricing         from '@/components/Pricing'
import Gallery         from '@/components/Gallery'
import Mission         from '@/components/Mission'
import Footer          from '@/components/Footer'

export default function Page() {
  return (
    <main>
      <Hero />
      <Features />
      <ProductInAction />
      <Gallery />
      <Mission />
      <Pricing />
      <Footer />
    </main>
  )
}
