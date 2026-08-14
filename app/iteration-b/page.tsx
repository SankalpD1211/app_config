"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Check,
  ChevronDown,
  Lock,
  Plus,
  Sparkles,
  Store,
  Trash2,
  X,
} from "lucide-react"
import {
  BRANDS,
  CITIES,
  INITIAL_PARTNERS,
  PARTNER_SCHEMA,
  STEPS,
  TYPE_ORDER,
  type ActionItem,
  type Group,
  type Partner,
  type PartnerSpec,
} from "@/lib/partner-data"

/* Soft palette bubble colors for partner avatars */
const BUBBLES = [
  "bg-violet-100 text-violet-600",
  "bg-rose-100 text-rose-500",
  "bg-amber-100 text-amber-600",
  "bg-emerald-100 text-emerald-600",
  "bg-sky-100 text-sky-600",
]
const bubbleFor = (name: string) => BUBBLES[name.charCodeAt(0) % BUBBLES.length]

/* -------------------------------- toggle -------------------------------- */
function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
        on ? "bg-violet-500" : "bg-rose-200"
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
          on ? "left-6" : "left-1"
        }`}
      />
    </button>
  )
}

/* ------------------------------- listing -------------------------------- */
function Listing({
  configured,
  activeType,
  setActiveType,
  onAdd,
  onOpen,
  onToggleStatus,
}: {
  configured: Partner[]
  activeType: string
  setActiveType: (t: string) => void
  onAdd: () => void
  onOpen: (p: Partner) => void
  onToggleStatus: (id: number) => void
}) {
  const partnersForType = configured.filter((p) => p.type === activeType)
  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      {/* left category rail as pill chips / cards */}
      <aside className="lg:w-72 lg:shrink-0">
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <div className="px-2 pb-2 pt-1 text-sm font-extrabold text-stone-700">Partner type</div>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {TYPE_ORDER.map((type) => {
              const count = configured.filter((p) => p.type === type).length
              const active = type === activeType
              return (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`flex items-center justify-between gap-2 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-all ${
                    active
                      ? "bg-violet-500 text-white shadow-md shadow-violet-200"
                      : "bg-violet-50 text-stone-600 hover:bg-violet-100"
                  }`}
                >
                  <span>{type}</span>
                  {count > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        active ? "bg-white/25 text-white" : "bg-white text-violet-500"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </aside>

      {/* right pane */}
      <div className="flex-1">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-stone-800">{activeType}</h1>
            <p className="mt-1 text-sm font-medium text-stone-500">
              Set up your partners with a friendly, guided flow.
            </p>
          </div>
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-transform hover:-translate-y-0.5 hover:bg-violet-600"
          >
            <Plus className="h-4 w-4" /> Add partner
          </button>
        </div>

        {partnersForType.length === 0 ? (
          <div className="rounded-3xl bg-white px-8 py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 text-violet-500">
              <Sparkles className="h-6 w-6" />
            </div>
            <div className="mb-1 text-lg font-extrabold text-stone-800">
              No {activeType.toLowerCase()} yet
            </div>
            <div className="text-sm font-medium text-stone-500">
              Add a partner to set up authorization, configuration, and store mapping.
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {partnersForType.map((p) => {
              const outletCount = p.groups.reduce((a, g) => a + g.outlets.length, 0)
              return (
                <div key={p.id} className="rounded-3xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <button className="flex items-center gap-3 text-left" onClick={() => onOpen(p)}>
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-extrabold ${bubbleFor(
                          p.name,
                        )}`}
                      >
                        {p.name[0]}
                      </div>
                      <div>
                        <div className="text-base font-extrabold text-stone-800">{p.name}</div>
                        <div className="mt-0.5 text-xs font-medium text-stone-500">
                          {p.groups.length} group{p.groups.length !== 1 ? "s" : ""} · {outletCount} outlets
                        </div>
                      </div>
                    </button>
                    <button
                      onClick={() => onOpen(p)}
                      className="rounded-full p-2 text-stone-300 hover:bg-violet-50 hover:text-violet-500"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-stone-50 px-4 py-3">
                    <span
                      className={`text-sm font-bold ${p.enabled ? "text-violet-600" : "text-stone-400"}`}
                    >
                      {p.enabled ? "Active" : "Paused"}
                    </span>
                    <Toggle on={p.enabled} onClick={() => onToggleStatus(p.id)} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------------------- store mapping ----------------------------- */
function StoreMapping({
  schema,
  groups,
  setGroups,
  lockedOutlets,
}: {
  schema: PartnerSpec
  groups: Group[]
  setGroups: (g: Group[]) => void
  lockedOutlets: Record<string, number>
}) {
  const [building, setBuilding] = useState(false)
  const [groupName, setGroupName] = useState("")
  const [picked, setPicked] = useState<Record<string, boolean>>({})
  const [branchCodes, setBranchCodes] = useState<Record<string, string>>({})
  const [activeCity, setActiveCity] = useState(Object.keys(CITIES)[0])

  const commit = () => {
    const outlets = Object.keys(picked).filter((o) => picked[o])
    if (!groupName || outlets.length === 0) return
    const codes: Record<string, string> = {}
    if (schema.storeMapping.branchCode) outlets.forEach((o) => (codes[o] = branchCodes[o] || ""))
    setGroups([...groups, { name: groupName, outlets, branchCodes: codes }])
    setBuilding(false)
    setGroupName("")
    setPicked({})
    setBranchCodes({})
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-stone-800">Store mapping</h2>
        {!building && (
          <button
            onClick={() => setBuilding(true)}
            className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-4 py-2 text-sm font-bold text-white hover:bg-violet-600"
          >
            <Plus className="h-4 w-4" /> New group
          </button>
        )}
      </div>

      {!building && groups.length === 0 && (
        <div className="rounded-3xl bg-white px-6 py-10 text-center shadow-sm">
          <div className="mb-1 text-base font-extrabold text-stone-800">No store groups yet</div>
          <div className="text-sm font-medium text-stone-500">
            Create a group to apply this configuration to a set of outlets.
          </div>
        </div>
      )}

      {!building &&
        groups.map((g, i) => (
          <div key={i} className="mb-3 rounded-3xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="text-base font-extrabold text-stone-800">{g.name}</div>
              <button
                onClick={() => setGroups(groups.filter((_, j) => j !== i))}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold text-rose-500 hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            </div>
            <div className="mt-1 text-xs font-medium text-stone-500">
              {g.outlets.length} outlets{schema.storeMapping.branchCode ? " · branch codes set" : ""}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {g.outlets.map((o) => (
                <span
                  key={o}
                  className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600"
                >
                  {o}
                  {schema.storeMapping.branchCode && g.branchCodes[o] ? ` · ${g.branchCodes[o]}` : ""}
                </span>
              ))}
            </div>
          </div>
        ))}

      {building && (
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <input
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Group name (e.g. North India stores)"
            className="mb-4 w-full rounded-2xl bg-stone-50 px-4 py-3 text-sm font-medium outline-none placeholder:text-stone-400 focus:ring-2 focus:ring-violet-200"
          />

          <div className="flex min-h-80 overflow-hidden rounded-2xl bg-stone-50">
            {/* city column */}
            <div className="w-40 shrink-0 overflow-y-auto p-2">
              {Object.keys(CITIES).map((c) => {
                const total = CITIES[c].length
                const avail = CITIES[c].filter((o) => lockedOutlets[o] === undefined).length
                return (
                  <button
                    key={c}
                    onClick={() => setActiveCity(c)}
                    className={`mb-1 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                      activeCity === c ? "bg-violet-500 text-white" : "text-stone-600 hover:bg-white"
                    }`}
                  >
                    <span>{c}</span>
                    <span className={`text-xs ${activeCity === c ? "text-white/80" : "text-stone-400"}`}>
                      {avail}/{total}
                    </span>
                  </button>
                )
              })}
            </div>
            {/* outlet column */}
            <div className="flex-1 overflow-y-auto p-2">
              {CITIES[activeCity].map((o) => {
                const lockedInGroup = lockedOutlets[o]
                const isLocked = lockedInGroup !== undefined
                const checked = !!picked[o]
                return (
                  <div
                    key={o}
                    className={`mb-1 flex items-center justify-between rounded-xl bg-white px-3 py-2.5 ${
                      isLocked ? "opacity-50" : ""
                    }`}
                  >
                    <label
                      className={`flex flex-1 items-center gap-3 ${
                        isLocked ? "cursor-not-allowed" : "cursor-pointer"
                      }`}
                    >
                      <input
                        type="checkbox"
                        disabled={isLocked}
                        checked={checked}
                        onChange={() => setPicked({ ...picked, [o]: !checked })}
                        className="h-4 w-4 rounded-md border-stone-300 text-violet-500 focus:ring-violet-400"
                      />
                      <span className="text-sm font-medium text-stone-700">{o}</span>
                      {isLocked && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-500">
                          <Lock className="h-3 w-3" /> in “{groups[lockedInGroup].name}”
                        </span>
                      )}
                    </label>
                    {schema.storeMapping.branchCode && checked && !isLocked && (
                      <input
                        value={branchCodes[o] || ""}
                        onChange={(e) => setBranchCodes({ ...branchCodes, [o]: e.target.value })}
                        placeholder="Branch code"
                        className="w-32 rounded-xl bg-stone-50 px-3 py-1.5 text-xs font-medium outline-none focus:ring-2 focus:ring-violet-200"
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-3">
            <button
              onClick={() => {
                setBuilding(false)
                setPicked({})
                setGroupName("")
              }}
              className="rounded-full px-5 py-2.5 text-sm font-bold text-stone-500 hover:bg-stone-100"
            >
              Cancel
            </button>
            <button
              onClick={commit}
              className="rounded-full bg-amber-400 px-6 py-2.5 text-sm font-bold text-amber-950 hover:bg-amber-500"
            >
              Save group
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* --------------------------- partner modal ------------------------------ */
function PartnerModal({
  type,
  existing,
  configured,
  onClose,
  onSave,
}: {
  type: string
  existing: Partner | null
  configured: Partner[]
  onClose: () => void
  onSave: (p: Partial<Partner> & { type: string; name: string }) => void
}) {
  const [step, setStep] = useState(0)
  const [partnerName, setPartnerName] = useState(existing?.name || "")
  const schema = partnerName ? PARTNER_SCHEMA[type]?.[partnerName] : null

  const [auth, setAuth] = useState<Record<string, string>>(existing?.auth || {})
  const [actions, setActions] = useState<Record<string, boolean | string>>(existing?.actions || {})
  const [groups, setGroups] = useState<Group[]>(existing?.groups || [])

  const chooseName = (name: string) => {
    setPartnerName(name)
    const s = PARTNER_SCHEMA[type][name]
    const init: Record<string, boolean | string> = {}
    ;[...(s.defaultActions || []), ...(s.personalizedActions || [])].forEach((a: ActionItem) => {
      if (a.kind === "toggle") init[a.key] = a.default
    })
    setActions(init)
    setAuth({})
    setGroups([])
  }

  const partnerOptions = Object.keys(PARTNER_SCHEMA[type] || {})

  const lockedOutlets = useMemo(() => {
    const m: Record<string, number> = {}
    groups.forEach((g, gi) => g.outlets.forEach((o) => (m[o] = gi)))
    return m
  }, [groups])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-violet-950/40 p-4 backdrop-blur-sm">
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] bg-orange-50 shadow-2xl">
        {/* header */}
        <div className="flex items-center justify-between bg-white px-6 py-5">
          <div>
            <div className="text-xl font-extrabold text-stone-800">
              {existing ? "Edit" : "Add"} {type.replace(/s$/, "")} partner
            </div>
            {partnerName && <div className="text-sm font-medium text-violet-500">{partnerName}</div>}
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold text-stone-500 hover:bg-stone-100"
            >
              <X className="h-4 w-4" /> Cancel
            </button>
            <button
              onClick={() =>
                onSave({ id: existing?.id, type, name: partnerName, auth, actions, groups, enabled: existing?.enabled ?? true })
              }
              disabled={!partnerName}
              className="inline-flex items-center gap-1.5 rounded-full bg-violet-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-violet-600 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-400"
            >
              <Check className="h-4 w-4" /> Save
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1">
          {/* left step nav */}
          <div className="w-60 shrink-0 p-5">
            <div className="rounded-3xl bg-white p-3">
              {STEPS.map((s, i) => (
                <button
                  key={s}
                  onClick={() => partnerName && setStep(i)}
                  disabled={!partnerName}
                  className={`mb-2 flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm transition-colors ${
                    step === i
                      ? "bg-violet-50 font-bold text-violet-600"
                      : partnerName
                        ? "font-semibold text-stone-500 hover:bg-stone-50"
                        : "cursor-not-allowed font-semibold text-stone-300"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                      step === i ? "bg-violet-500 text-white" : "bg-stone-100 text-stone-400"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* right content */}
          <div className="flex-1 overflow-y-auto p-6">
            {!partnerName && (
              <div>
                <div className="mb-4 text-lg font-extrabold text-stone-800">
                  Choose a {type.replace(/s$/, "").toLowerCase()}
                </div>
                {partnerOptions.length === 0 && (
                  <div className="text-sm font-medium text-stone-500">
                    No partners defined for this type yet — configs to be added iteratively.
                  </div>
                )}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {partnerOptions
                    .filter((n) => !configured.some((c) => c.type === type && c.name === n))
                    .map((n) => (
                      <button
                        key={n}
                        onClick={() => chooseName(n)}
                        className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 text-left text-sm font-bold text-stone-700 shadow-sm transition-transform hover:-translate-y-0.5 hover:text-violet-600"
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold ${bubbleFor(
                            n,
                          )}`}
                        >
                          {n[0]}
                        </span>
                        {n}
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* STEP 1 — Authorization */}
            {partnerName && schema && step === 0 && (
              <div>
                <h2 className="mb-4 text-xl font-extrabold text-stone-800">Authorization</h2>
                {schema.auth.length === 0 ? (
                  <div className="rounded-3xl bg-white px-6 py-10 text-center shadow-sm">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <Check className="h-6 w-6" />
                    </div>
                    <div className="mb-1 text-base font-extrabold text-stone-800">
                      No authorization required
                    </div>
                    <div className="text-sm font-medium text-stone-500">
                      {partnerName} connects without credentials at brand level.
                    </div>
                  </div>
                ) : (
                  <div className="rounded-3xl bg-white p-6 shadow-sm">
                    {schema.auth.map((f) => (
                      <div key={f.key} className="mb-4 last:mb-0">
                        <label className="mb-2 block text-sm font-bold text-stone-700">
                          {f.label}
                          {f.oneTime && <span className="font-medium text-stone-400"> · one-time</span>}
                          {f.optional && <span className="font-medium text-stone-400"> (optional)</span>}
                        </label>
                        <input
                          type={f.secret ? "password" : "text"}
                          value={auth[f.key] || ""}
                          placeholder={`Enter ${f.label.toLowerCase()}`}
                          onChange={(e) => setAuth({ ...auth, [f.key]: e.target.value })}
                          className="w-full rounded-2xl bg-stone-50 px-4 py-3 text-sm font-medium outline-none placeholder:text-stone-400 focus:ring-2 focus:ring-violet-200"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 2 — Configuration */}
            {partnerName && schema && step === 1 && (
              <div>
                <h2 className="mb-4 text-xl font-extrabold text-stone-800">Configuration</h2>
                <div className="mb-4 rounded-3xl bg-white p-3 shadow-sm">
                  <div className="px-3 pb-1 pt-2 text-xs font-extrabold uppercase tracking-wide text-violet-400">
                    Default actions
                  </div>
                  {schema.defaultActions.map((a) => (
                    <div
                      key={a.key}
                      className="flex items-center justify-between rounded-2xl px-3 py-3 hover:bg-stone-50"
                    >
                      <span className="text-sm font-semibold text-stone-700">{a.label}</span>
                      <Toggle
                        on={!!actions[a.key]}
                        onClick={() => setActions({ ...actions, [a.key]: !actions[a.key] })}
                      />
                    </div>
                  ))}
                </div>
                {schema.personalizedActions.length > 0 && (
                  <div className="rounded-3xl bg-white p-3 shadow-sm">
                    <div className="px-3 pb-1 pt-2 text-xs font-extrabold uppercase tracking-wide text-violet-400">
                      Personalized actions
                    </div>
                    {schema.personalizedActions.map((a) => (
                      <div key={a.key} className="px-3 py-3">
                        {a.kind === "toggle" ? (
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-stone-700">{a.label}</span>
                            <Toggle
                              on={!!actions[a.key]}
                              onClick={() => setActions({ ...actions, [a.key]: !actions[a.key] })}
                            />
                          </div>
                        ) : a.kind === "mapping" ? (
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <div className="text-sm font-semibold text-stone-700">{a.label}</div>
                              {a.hint && (
                                <div className="mt-0.5 text-xs font-medium text-stone-400">{a.hint}</div>
                              )}
                            </div>
                            <button className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-violet-50 px-4 py-2 text-xs font-bold text-violet-600 hover:bg-violet-100">
                              Configure <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div>
                            <label className="mb-2 block text-sm font-bold text-stone-700">
                              {a.label}
                              {a.optional && <span className="font-medium text-stone-400"> (optional)</span>}
                            </label>
                            <input
                              value={(actions[a.key] as string) || ""}
                              placeholder={`Enter ${a.label.toLowerCase()}`}
                              onChange={(e) => setActions({ ...actions, [a.key]: e.target.value })}
                              className="w-full rounded-2xl bg-stone-50 px-4 py-3 text-sm font-medium outline-none placeholder:text-stone-400 focus:ring-2 focus:ring-violet-200"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 3 — Store Mapping */}
            {partnerName && schema && step === 2 && (
              <StoreMapping
                schema={schema}
                groups={groups}
                setGroups={setGroups}
                lockedOutlets={lockedOutlets}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* --------------------------------- shell -------------------------------- */
export default function IterationBDashboard() {
  const [brand, setBrand] = useState(BRANDS[0])
  const [activeType, setActiveType] = useState("POS Integrations")
  const [configured, setConfigured] = useState<Partner[]>(INITIAL_PARTNERS)
  const [modal, setModal] = useState<{ type: string; existing: Partner | null } | null>(null)

  const savePartner = (p: Partial<Partner> & { type: string; name: string }) => {
    setConfigured((prev) => {
      if (p.id) return prev.map((x) => (x.id === p.id ? { ...x, ...p } : x))
      return [...prev, { ...(p as Partner), id: Date.now() }]
    })
    setModal(null)
  }

  return (
    <div className="min-h-screen bg-orange-50 font-rounded text-stone-800">
      {/* top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-white/80 px-6 py-4 backdrop-blur">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-violet-500 text-white">
              <Store className="h-4 w-4" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-stone-800">App Config</span>
          </div>
          <span className="hidden text-sm font-medium text-stone-400 sm:inline">
            Brand-level partner setup
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="hidden rounded-full px-4 py-2 text-sm font-bold text-stone-500 hover:bg-stone-100 sm:inline"
          >
            Switch design
          </Link>
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
            <Store className="h-4 w-4 text-violet-400" />
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="cursor-pointer bg-transparent text-sm font-bold text-stone-700 outline-none"
            >
              {BRANDS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <ChevronDown className="h-4 w-4 text-violet-400" />
          </div>
        </div>
      </header>

      {/* body */}
      <main className="mx-auto max-w-6xl px-6 py-8">
        <Listing
          configured={configured}
          activeType={activeType}
          setActiveType={setActiveType}
          onAdd={() => setModal({ type: activeType, existing: null })}
          onOpen={(p) => setModal({ type: p.type, existing: p })}
          onToggleStatus={(id) =>
            setConfigured((prev) => prev.map((x) => (x.id === id ? { ...x, enabled: !x.enabled } : x)))
          }
        />
      </main>

      {modal && (
        <PartnerModal
          type={modal.type}
          existing={modal.existing}
          configured={configured}
          onClose={() => setModal(null)}
          onSave={savePartner}
        />
      )}
    </div>
  )
}
