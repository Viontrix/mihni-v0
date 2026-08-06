import { Suspense } from "react"
import PerformanceAnalyzerClient from "./performance-analyzer-client"

export default function PerformanceAnalyzerPage() {
  return (
    <Suspense fallback={null}>
      <PerformanceAnalyzerClient />
    </Suspense>
  )
}
