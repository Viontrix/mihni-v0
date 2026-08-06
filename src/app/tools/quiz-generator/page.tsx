import { Suspense } from "react"
import QuizGeneratorClient from "./quiz-generator-client"

export default function QuizGeneratorPage() {
  return (
    <Suspense fallback={null}>
      <QuizGeneratorClient />
    </Suspense>
  )
}
