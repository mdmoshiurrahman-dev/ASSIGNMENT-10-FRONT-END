import { Suspense } from "react"
import { LockKeyhole, ShieldCheck, Sparkles } from "lucide-react"

import { LoginForm } from "@/components/(auth)/login-form"

const highlights = [
  {
    icon: ShieldCheck,
    title: "Secure, verified access",
    description: "Your session is validated server-side on every request.",
  },
  {
    icon: Sparkles,
    title: "Personalized marketplace",
    description: "Pick up your wishlist, purchases and saved comparisons.",
  },
  {
    icon: LockKeyhole,
    title: "Private downloads",
    description: "Access your purchased digital files any time, securely.",
  },
]

export default function Login() {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Brand / marketing panel */}
      <section className="relative hidden overflow-hidden border-r bg-gradient-to-br from-primary/10 via-background to-accent/40 p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="max-w-md">
          <span className="text-sm font-semibold tracking-widest text-primary uppercase">
            PixelMart
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance">
            Welcome back to your marketplace.
          </h1>
          <p className="mt-3 text-muted-foreground">
            Sign in to manage your purchases, wishlist and seller dashboard.
          </p>
        </div>

        <ul className="mt-12 flex max-w-md flex-col gap-6">
          {highlights.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-medium">{title}</p>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Form panel */}
      <section className="flex flex-col items-center justify-center px-4 py-10 sm:px-6 lg:px-12">
        <div className="mb-8 text-center lg:hidden">
          <h1 className="text-2xl font-bold tracking-tight">PixelMart</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to continue.
          </p>
        </div>

        <Suspense fallback={<div className="h-96 w-full max-w-md animate-pulse rounded-xl bg-muted" />}>
          <LoginForm />
        </Suspense>
      </section>
    </div>
  )
}
