"use client"

import { useMemo, useState } from "react"
import {
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  ChevronRight,
  Lock,
  Plus,
  Search,
  ShieldCheck,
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
  type ConfigSection,
  type Group,
  type MapRow,
  type Partner,
  type PartnerSpec,
} from "@/lib/partner-data"

/* -------------------------------- toggle -------------------------------- */
function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        on ? "bg-emerald-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
          on ? "left-[22px]" : "left-0.5"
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
  onRemove,
}: {
  configured: Partner[]
  activeType: string
  setActiveType: (t: string) => void
  onAdd: () => void
  onOpen: (p: Partner) => void
  onToggleStatus: (id: number) => void
  onRemove: (p: Partner) => void
}) {
  const partnersForType = configured.filter((p) => p.type === activeType)
  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      {/* left category rail */}
      <aside className="lg:w-72 lg:shrink-0">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="px-3 pb-2 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Partner type
          </div>
          {TYPE_ORDER.map((type) => {
            const count = configured.filter((p) => p.type === type).length
            const active = type === activeType
            return (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`mb-1 flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-sm transition-colors ${
                  active
                    ? "bg-emerald-50 font-semibold text-emerald-700"
                    : "font-medium text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span>{type}</span>
                {count > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      active ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </aside>

      {/* right pane */}
      <div className="flex-1">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{activeType}</h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage authorization, configuration, and store mapping.
            </p>
          </div>
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" /> New partner
          </button>
        </div>

        {partnersForType.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-8 py-16 text-center">
            <div className="mb-1 text-base font-semibold text-slate-900">
              No {activeType.toLowerCase()} configured yet
            </div>
            <div className="text-sm text-slate-500">
              Add a partner to set up authorization, configuration, and store mapping.
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {partnersForType.map((p, i) => {
              const outletCount = p.groups.reduce((a, g) => a + g.outlets.length, 0)
              return (
                <div
                  key={p.id}
                  className={`flex items-center justify-between px-5 py-4 ${
                    i ? "border-t border-slate-100" : ""
                  }`}
                >
                  <button
                    className="flex flex-1 items-center gap-4 text-left"
                    onClick={() => onOpen(p)}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-lg font-bold text-emerald-700">
                      {p.name[0]}
                    </div>
                    <div>
                      <div className="text-[15px] font-semibold text-slate-900">{p.name}</div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {p.groups.length} store group{p.groups.length !== 1 ? "s" : ""} · {outletCount}{" "}
                        outlets
                      </div>
                    </div>
                  </button>
                  <div className="flex items-center gap-4">
                    <span
                      className={`hidden rounded-full px-2.5 py-1 text-xs font-semibold sm:inline ${
                        p.enabled ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {p.enabled ? "Active" : "Paused"}
                    </span>
                    <Toggle on={p.enabled} onClick={() => onToggleStatus(p.id)} />
                    <button
                      onClick={() => onRemove(p)}
                      aria-label={`Remove ${p.name} integration`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onOpen(p)}
                      aria-label={`Open ${p.name} integration`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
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

/* --------------------- one configuration = one section ------------------ */
function ConfigCard({
  section,
  value,
  onChange,
}: {
  section: ConfigSection
  value: unknown
  onChange: (v: unknown) => void
}) {
  const [open, setOpen] = useState(true)

  const summary = () => {
    if (section.kind === "toggle") return (value as boolean) ? "Enabled" : "Disabled"
    if (section.kind === "select") return (value as string) || "Not set"
    if (section.kind === "text") return (value as string) || "Not set"
    const rows = (value as MapRow[]) || []
    return `${rows.length} mapping${rows.length !== 1 ? "s" : ""}`
  }

  return (
    <div className="mb-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <div>
          <div className="text-[15px] font-bold text-slate-900">{section.title}</div>
          <div className="mt-0.5 text-xs text-slate-500">{summary()}</div>
        </div>
        <ChevronDown
          className={`h-5 w-5 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="border-t border-slate-100 px-5 py-4">
          {section.description && (
            <p className="mb-4 text-sm text-slate-500">{section.description}</p>
          )}

          {section.kind === "toggle" && (
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">{section.title}</span>
              <Toggle on={!!value} onClick={() => onChange(!value)} />
            </div>
          )}

          {section.kind === "select" && (
            <select
              value={(value as string) || ""}
              onChange={(e) => onChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            >
              <option value="">Select {section.title.toLowerCase()}</option>
              {section.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          )}

          {section.kind === "text" && (
            <input
              value={(value as string) || ""}
              placeholder={`Enter ${section.title.toLowerCase()}`}
              onChange={(e) => onChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          )}

          {section.kind === "mapping" && (
            <MappingEditor
              section={section}
              rows={(value as MapRow[]) || []}
              onChange={(rows) => onChange(rows)}
            />
          )}
        </div>
      )}
    </div>
  )
}

function MappingEditor({
  section,
  rows,
  onChange,
}: {
  section: Extract<ConfigSection, { kind: "mapping" }>
  rows: MapRow[]
  onChange: (rows: MapRow[]) => void
}) {
  const addRow = () => onChange([...rows, {}])
  const removeRow = (i: number) => onChange(rows.filter((_, j) => j !== i))
  const setCell = (i: number, key: string, val: string) =>
    onChange(rows.map((r, j) => (j === i ? { ...r, [key]: val } : r)))

  return (
    <div>
      {rows.length === 0 && (
        <div className="mb-3 rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-500">
          No mappings yet.
        </div>
      )}
      {rows.map((row, i) => (
        <div key={i} className="mb-2 flex items-end gap-2">
          {section.columns.map((col) => (
            <div key={col.key} className="flex-1">
              <label className="mb-1 block text-xs font-medium text-slate-500">{col.label}</label>
              <select
                value={row[col.key] || ""}
                onChange={(e) => setCell(i, col.key, e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Select</option>
                {col.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
          ))}
          <button
            onClick={() => removeRow(i)}
            className="mb-0.5 rounded-lg p-2 text-red-500 hover:bg-red-50"
            aria-label="Remove mapping"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button
        onClick={addRow}
        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
      >
        <Plus className="h-4 w-4" /> {section.addLabel}
      </button>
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
  const [picked, setPicked] = useState<Record<string, boolean>>({})
  const [branchCodes, setBranchCodes] = useState<Record<string, string>>({})
  const [activeCity, setActiveCity] = useState(Object.keys(CITIES)[0])

  const requiresBranchCode = schema.storeMapping.branchCode
  const selectedOutlets = Object.keys(picked).filter((o) => picked[o])
  // Foodics-style rule: every selected outlet must carry a non-empty branch code.
  const missingBranchCodes = requiresBranchCode
    ? selectedOutlets.filter((o) => !(branchCodes[o] && branchCodes[o].trim()))
    : []
  const canSave = selectedOutlets.length > 0 && missingBranchCodes.length === 0

  const reset = () => {
    setBuilding(false)
    setPicked({})
    setBranchCodes({})
  }

  const commit = () => {
    if (!canSave) return
    const codes: Record<string, string> = {}
    if (requiresBranchCode) selectedOutlets.forEach((o) => (codes[o] = branchCodes[o].trim()))
    setGroups([...groups, { name: `Store group ${groups.length + 1}`, outlets: selectedOutlets, branchCodes: codes }])
    reset()
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Store mapping</h2>
        {!building && (
          <button
            onClick={() => setBuilding(true)}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" /> New group
          </button>
        )}
      </div>

      {!building && groups.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
          <div className="mb-1 text-base font-semibold text-slate-900">No store groups yet</div>
          <div className="text-sm text-slate-500">
            Create a group to apply this configuration to a set of outlets.
          </div>
        </div>
      )}

      {!building &&
        groups.map((g, i) => (
          <div key={i} className="mb-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="text-[15px] font-semibold text-slate-900">{g.name}</div>
              <button
                onClick={() => setGroups(groups.filter((_, j) => j !== i))}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {g.outlets.length} outlets{requiresBranchCode ? " · branch codes set" : ""}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {g.outlets.map((o) => (
                <span
                  key={o}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
                >
                  {o}
                  {requiresBranchCode && g.branchCodes[o] ? ` · ${g.branchCodes[o]}` : ""}
                </span>
              ))}
            </div>
          </div>
        ))}

      {building && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          {requiresBranchCode && (
            <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                A branch code is required for every selected outlet. You can&apos;t save this group
                until each one is filled in.
              </span>
            </div>
          )}

          <div className="flex min-h-80 overflow-hidden rounded-xl border border-slate-200">
            {/* city column */}
            <div className="w-44 shrink-0 overflow-y-auto border-r border-slate-200">
              {Object.keys(CITIES).map((c) => {
                const total = CITIES[c].length
                const avail = CITIES[c].filter((o) => lockedOutlets[o] === undefined).length
                return (
                  <button
                    key={c}
                    onClick={() => setActiveCity(c)}
                    className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm ${
                      activeCity === c
                        ? "bg-emerald-50 font-semibold text-emerald-700"
                        : "font-medium text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span>{c}</span>
                    <span className="text-xs text-slate-400">
                      {avail}/{total}
                    </span>
                  </button>
                )
              })}
            </div>
            {/* outlet column */}
            <div className="flex-1 overflow-y-auto">
              {CITIES[activeCity].map((o) => {
                const lockedInGroup = lockedOutlets[o]
                const isLocked = lockedInGroup !== undefined
                const checked = !!picked[o]
                const needsCode = requiresBranchCode && checked && !(branchCodes[o] && branchCodes[o].trim())
                return (
                  <div
                    key={o}
                    className={`flex items-center justify-between border-b border-slate-100 px-4 py-3 ${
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
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-sm text-slate-800">{o}</span>
                      {isLocked && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                          <Lock className="h-3 w-3" /> in &ldquo;{groups[lockedInGroup].name}&rdquo;
                        </span>
                      )}
                    </label>
                    {requiresBranchCode && checked && !isLocked && (
                      <input
                        value={branchCodes[o] || ""}
                        onChange={(e) => setBranchCodes({ ...branchCodes, [o]: e.target.value })}
                        placeholder="Branch code *"
                        className={`w-40 rounded-lg border px-3 py-1.5 text-xs outline-none focus:ring-2 ${
                          needsCode
                            ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                            : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
                        }`}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {requiresBranchCode && selectedOutlets.length > 0 && missingBranchCodes.length > 0 && (
            <div className="mt-3 text-xs font-medium text-red-600">
              {missingBranchCodes.length} selected outlet
              {missingBranchCodes.length !== 1 ? "s are" : " is"} missing a branch code.
            </div>
          )}

          <div className="mt-4 flex justify-end gap-3">
            <button
              onClick={reset}
              className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={commit}
              disabled={!canSave}
              className="rounded-full bg-amber-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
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
  const [revealedAuth, setRevealedAuth] = useState<Record<string, boolean>>({})
  const [configs, setConfigs] = useState<Record<string, unknown>>(existing?.configs || {})
  const [groups, setGroups] = useState<Group[]>(existing?.groups || [])

  const chooseName = (name: string) => {
    setPartnerName(name)
    const s = PARTNER_SCHEMA[type][name]
    const init: Record<string, unknown> = {}
    s.configs.forEach((c) => {
      if (c.kind === "toggle") init[c.id] = c.default
      else if (c.kind === "mapping") init[c.id] = []
      else init[c.id] = ""
    })
    setConfigs(init)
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-slate-50 shadow-2xl">
        {/* header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <div className="text-lg font-bold text-slate-900">
              {existing ? "Edit" : "Add"} {type.replace(/s$/, "")} partner
            </div>
            {partnerName && <div className="text-sm text-emerald-600">{partnerName}</div>}
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              <X className="h-4 w-4" /> Cancel
            </button>
            <button
              onClick={() =>
                onSave({
                  id: existing?.id,
                  type,
                  name: partnerName,
                  auth,
                  configs,
                  groups,
                  enabled: existing?.enabled ?? true,
                })
              }
              disabled={!partnerName}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Check className="h-4 w-4" /> Save changes
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1">
          {/* left step nav */}
          <div className="w-56 shrink-0 border-r border-slate-200 p-4">
            <div className="rounded-xl bg-white p-2">
              {STEPS.map((s, i) => (
                <button
                  key={s}
                  onClick={() => partnerName && setStep(i)}
                  disabled={!partnerName}
                  className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors ${
                    step === i
                      ? "bg-emerald-50 font-semibold text-emerald-700"
                      : partnerName
                        ? "font-medium text-slate-600 hover:bg-slate-50"
                        : "cursor-not-allowed font-medium text-slate-300"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      step === i ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500"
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
                <div className="mb-4 text-base font-semibold text-slate-900">
                  Choose a {type.replace(/s$/, "").toLowerCase()}
                </div>
                {partnerOptions.length === 0 && (
                  <div className="text-sm text-slate-500">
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
                        className="rounded-xl border border-slate-200 bg-white px-4 py-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-500 hover:bg-emerald-50"
                      >
                        {n}
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* STEP 1 — Authorization */}
            {partnerName && schema && step === 0 && (
              <div>
                <h2 className="mb-4 text-lg font-bold text-slate-900">Authorization</h2>
                {schema.auth.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
                    <ShieldCheck className="mx-auto mb-3 h-8 w-8 text-emerald-600" />
                    <div className="mb-1 text-base font-semibold text-slate-900">
                      No authorization required
                    </div>
                    <div className="text-sm text-slate-500">
                      {partnerName} connects without credentials at brand level.
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    {schema.auth.map((f) => (
                      <div key={f.key} className="mb-4 last:mb-0">
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          {f.label}
                          {f.oneTime && <span className="font-medium text-slate-400"> · one-time</span>}
                          {f.optional && <span className="font-medium text-slate-400"> (optional)</span>}
                        </label>
                        <div className="relative">
                          <input
                            type={f.secret && !revealedAuth[f.key] ? "password" : "text"}
                            value={auth[f.key] || ""}
                            placeholder={`Enter ${f.label.toLowerCase()}`}
                            onChange={(e) => setAuth({ ...auth, [f.key]: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-sm outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                          />
                          {f.secret && (
                            <button
                              type="button"
                              aria-label={revealedAuth[f.key] ? `Mask ${f.label}` : `Reveal ${f.label}`}
                              onClick={() =>
                                setRevealedAuth({ ...revealedAuth, [f.key]: !revealedAuth[f.key] })
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                              {revealedAuth[f.key] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 2 — Configuration (each config = its own section) */}
            {partnerName && schema && step === 1 && (
              <div>
                <h2 className="mb-4 text-lg font-bold text-slate-900">Configuration</h2>
                {schema.configs.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
                    <div className="mb-1 text-base font-semibold text-slate-900">
                      No configuration needed
                    </div>
                    <div className="text-sm text-slate-500">
                      {partnerName} works out of the box — jump to store mapping.
                    </div>
                  </div>
                ) : (
                  schema.configs.map((section) => (
                    <ConfigCard
                      key={section.id}
                      section={section}
                      value={configs[section.id]}
                      onChange={(v) => setConfigs({ ...configs, [section.id]: v })}
                    />
                  ))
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

/* -------------------------- removal confirmation ------------------------- */
function RemoveIntegrationModal({
  partner,
  onCancel,
  onConfirm,
}: {
  partner: Partner
  onCancel: () => void
  onConfirm: () => void
}) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-labelledby="remove-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
          <Trash2 className="h-5 w-5" />
        </div>
        <h2 id="remove-title" className="mt-4 text-lg font-bold text-slate-900">Remove integration?</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          This will remove <span className="font-semibold text-slate-700">{partner.name}</span>, its credentials, configuration, and store mappings from this dashboard.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button>
          <button onClick={onConfirm} className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700">Remove integration</button>
        </div>
      </div>
    </div>
  )
}

/* --------------------------------- shell -------------------------------- */
export default function Dashboard() {
  const [brand, setBrand] = useState(BRANDS[0])
  const [activeType, setActiveType] = useState("POS Integrations")
  const [configured, setConfigured] = useState<Partner[]>(INITIAL_PARTNERS)
  const [modal, setModal] = useState<{ type: string; existing: Partner | null } | null>(null)
  const [removeTarget, setRemoveTarget] = useState<Partner | null>(null)

  const savePartner = (p: Partial<Partner> & { type: string; name: string }) => {
    setConfigured((prev) => {
      if (p.id) return prev.map((x) => (x.id === p.id ? { ...x, ...p } : x))
      return [...prev, { ...(p as Partner), id: Date.now() }]
    })
    setModal(null)
  }

  return (
    <div className="min-h-screen bg-slate-100 font-rounded text-slate-900">
      {/* top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Store className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">App Config</span>
          </div>
          <span className="hidden text-sm text-slate-400 sm:inline">Brand-level partner setup</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:bg-slate-50 sm:flex"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2">
            <Store className="h-4 w-4 text-emerald-500" />
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="cursor-pointer bg-transparent text-sm font-semibold text-slate-700 outline-none"
            >
              {BRANDS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <ChevronDown className="h-4 w-4 text-slate-400" />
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
          onRemove={(p) => setRemoveTarget(p)}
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
      {removeTarget && (
        <RemoveIntegrationModal
          partner={removeTarget}
          onCancel={() => setRemoveTarget(null)}
          onConfirm={() => {
            setConfigured((prev) => prev.filter((p) => p.id !== removeTarget.id))
            setRemoveTarget(null)
          }}
        />
      )}
    </div>
  )
}
