import Link from "next/link"
import { ArrowRight, LayoutGrid, Sparkles } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 px-6 py-16 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-500">
            <LayoutGrid className="h-3.5 w-3.5" /> Partner Config Dashboard
          </span>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-slate-900">
            Two design directions, one data model
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-sm leading-relaxed text-slate-500">
            Both iterations share the exact same partner schema, three-step wizard, per-partner outlet
            locking, and branch-code logic. Only the visual language changes.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Iteration A */}
          <Link
            href="/iteration-a"
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-40 items-center justify-center bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500 text-white">
                  <LayoutGrid className="h-5 w-5" />
                </div>
                <div className="flex gap-1.5">
                  <span className="h-6 w-6 rounded-md bg-emerald-500" />
                  <span className="h-6 w-6 rounded-md bg-slate-500" />
                  <span className="h-6 w-6 rounded-md bg-amber-400" />
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                Iteration A
              </div>
              <div className="mt-1 text-lg font-bold text-slate-900">Refined SaaS</div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                Polished neutrals, clear hierarchy, rounded cards and subtle depth. A cleaner evolution
                of the original green / amber dashboard.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                Open dashboard
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Iteration B */}
          <Link
            href="/iteration-b"
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-40 items-center justify-center bg-orange-50">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-500 text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="flex gap-1.5">
                  <span className="h-6 w-6 rounded-full bg-violet-400" />
                  <span className="h-6 w-6 rounded-full bg-rose-300" />
                  <span className="h-6 w-6 rounded-full bg-amber-300" />
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-violet-500">
                Iteration B
              </div>
              <div className="mt-1 text-lg font-bold text-slate-900">Soft &amp; Friendly</div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                Warm rounded UI with pastel accents, playful pill toggles and bubbly cards. Approachable
                and light, with a rounded typeface.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600">
                Open dashboard
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
