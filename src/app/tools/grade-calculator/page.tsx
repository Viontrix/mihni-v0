import { Suspense } from "react"
import GradeCalculatorClient from "./grade-calculator-client"

export default function GradeCalculatorPage() {
  return (
    <Suspense fallback={null}>
      <GradeCalculatorClient />
    </Suspense>
  )
}
