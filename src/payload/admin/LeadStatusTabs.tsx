import type { BeforeListTableServerProps } from 'payload'

const statuses = [
  { value: undefined, label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'closed', label: 'Closed' },
] as const

/** Quick status filter above the Leads list (date filters use the built-in Filters). */
export async function LeadStatusTabs({ payload, user, searchParams }: BeforeListTableServerProps) {
  const base = `${payload.config.routes.admin}/collections/leads/`
  const sp = (searchParams ?? {}) as Record<string, unknown>
  const where = sp.where as { status?: { equals?: string } } | undefined
  const active = where?.status?.equals ?? (sp['where[status][equals]'] as string | undefined)

  const counts = await Promise.all(
    statuses.map((s) =>
      payload.count({
        collection: 'leads',
        where: s.value ? { status: { equals: s.value } } : {},
        user,
        overrideAccess: false,
      }),
    ),
  )

  return (
    <nav className="pits-tabs" aria-label="Filter leads by status">
      {statuses.map((s, i) => {
        const href = s.value ? `${base}?where[status][equals]=${s.value}` : base
        const isActive = active === s.value
        return (
          <a key={s.label} href={href} className="pits-tabs__tab" aria-current={isActive ? 'page' : undefined}>
            {s.label}
            <span className="pits-tabs__count">{counts[i]?.totalDocs ?? 0}</span>
          </a>
        )
      })}
    </nav>
  )
}
