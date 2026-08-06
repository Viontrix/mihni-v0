import { Suspense } from "react"
import ReportGeneratorClient from "./report-generator-client"

export default function ReportGeneratorPage() {
  return (
    <Suspense fallback={null}>
      <ReportGeneratorClient />
    </Suspense>
  )
}
