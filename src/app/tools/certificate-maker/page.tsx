import { Suspense } from "react"
import CertificateMakerClient from "./certificate-maker-client"

export default function CertificateMakerPage() {
  return (
    <Suspense fallback={null}>
      <CertificateMakerClient />
    </Suspense>
  )
}
