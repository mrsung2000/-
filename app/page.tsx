import { Header } from "@/components/layout/Header"
import { Hero } from "@/components/sections/Hero"
import { Features } from "@/components/sections/Features"
import { About } from "@/components/sections/About"
import { Footer } from "@/components/sections/Footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <About />
      </main>
      <Footer />
    </div>
  )
}
