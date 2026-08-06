import { Suspense } from "react"
import ScheduleBuilderClient from "./schedule-builder-client"

export default function ScheduleBuilderPage() {
  return (
    <Suspense fallback={null}>
      <ScheduleBuilderClient />
    </Suspense>
  )
}
