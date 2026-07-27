import { AiAssistant } from "@/components/ai-assistant"
import { AiTools } from "@/components/ai-tools"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { JobCategories } from "@/components/job-categories"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Testimonials } from "@/components/testimonials"
import { TrendingJobs } from "@/components/trending-jobs"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <JobCategories />
        <TrendingJobs />
        <AiTools />
        <HowItWorks />
        <Testimonials />
      </main>
      <SiteFooter />
      <AiAssistant />
    </>
  )
}
