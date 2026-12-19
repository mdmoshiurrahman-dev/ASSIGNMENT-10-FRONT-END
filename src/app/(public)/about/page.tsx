import { Suspense } from "react"

import AboutContent from "./about-content"

export default function About() {
  return (
    <Suspense fallback={null}>
      <AboutContent />
    </Suspense>
  )
}
