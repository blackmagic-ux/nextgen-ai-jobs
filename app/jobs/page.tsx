import type { Metadata } from "next"
import { AiAssistant } from "@/components/ai-assistant"
import { JobsBrowser } from "@/components/jobs-browser"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = {
  title: "Search Jobs — NextGen AI Jobs",
  description:
    "Search verified government, private, remote, internship and part-time jobs worldwide. Filter by salary, education, experience and work mode. Free to apply.",
}

export default function JobsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JobsBrowser />
      </main>
      <SiteFooter />
      <AiAssistant />
    </>
  )
}
