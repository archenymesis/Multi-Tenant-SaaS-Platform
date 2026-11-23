import { Header } from "@/components/header"
import { DashboardPreview } from "@/components/landing/dashboard-preview"
import { Features } from "@/components/landing/features"
import { FinalCta } from "@/components/landing/final-cta"
import { Footer } from "@/components/landing/footer"
import { Hero } from "@/components/landing/hero"
import { HowItWorks } from "@/components/landing/how-it-works"
import { syncUser } from "@/lib/actions/users"
import { currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"

export default async function Home() {
  const user = await currentUser()

  await syncUser()

  if(user) redirect("/organizations")
  
  return (
    <>
      <div className="bg-parchment overflow-x-hidden scroll-smooth selection:bg-[rgba(185, 138, 47, .25)]  w-screen min-h-screen fixed z-0 flex justify-center px-6 py-40 pointer-events-none"></div>
      <div>
        <div className="relative z-20 text-ink">
          <Header/>
          <main className="container mx-auto">
            <Hero/>
            <HowItWorks/>
            <Features/>
            <DashboardPreview/>
            <FinalCta/>
          </main>
          <Footer/>
        </div>
      </div>
    </>
  )
}