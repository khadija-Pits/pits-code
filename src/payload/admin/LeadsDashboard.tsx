import type { ServerProps } from 'payload'

import { deviceLabel } from '@/lib/devices'

const dateFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

/** Dashboard panel: count of new leads + the 10 most recent leads. */
export async function LeadsDashboard({ payload, user }: ServerProps) {
  if (!user) return null
  const admin = payload.config.routes.admin

  const [newCount, latest] = await Promise.all([
    payload.count({
      collection: 'leads',
      where: { status: { equals: 'new' } },
      user,
      overrideAccess: false,
    }),
    payload.find({
      collection: 'leads',
      sort: '-createdAt',
      limit: 10,
      depth: 0,
      user,
      overrideAccess: false,
    }),
  ])

  const listUrl = `${admin}/collections/leads`

  return (
    <section className="pits-dash" aria-labelledby="pits-dash-title">
      <div className="pits-dash__head">
        <h2 id="pits-dash-title">Lead inbox</h2>
        <a className="pits-dash__all" href={`${listUrl}/`}>
          View all leads →
        </a>
      </div>

      <div className="pits-dash__stats">
        <a className="pits-dash__stat pits-dash__stat--new" href={`${listUrl}/?where[status][equals]=new`}>
          <span className="pits-dash__stat-num">{newCount.totalDocs}</span>
          <span className="pits-dash__stat-label">New leads waiting</span>
        </a>
        <div className="pits-dash__stat">
          <span className="pits-dash__stat-num">{latest.totalDocs}</span>
          <span className="pits-dash__stat-label">Leads in total</span>
        </div>
      </div>

      {latest.docs.length === 0 ? (
        <p className="pits-dash__empty">
          No leads yet. Every form submission on the website will appear here.
        </p>
      ) : (
        <div className="pits-dash__table-wrap">
          <table className="pits-dash__table">
            <caption className="sr-only">Latest 10 leads</caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Contact</th>
                <th scope="col">Device</th>
                <th scope="col">Source page</th>
                <th scope="col">Status</th>
                <th scope="col">Received</th>
              </tr>
            </thead>
            <tbody>
              {latest.docs.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <a href={`${listUrl}/${lead.id}/`}>{lead.name || `${lead.firstName} ${lead.lastName}`}</a>
                    {lead.company ? <span className="pits-dash__muted">{lead.company}</span> : null}
                  </td>
                  <td>
                    <a href={`mailto:${lead.email}`}>{lead.email}</a>
                    <span className="pits-dash__muted">{lead.phone}</span>
                  </td>
                  <td>{deviceLabel(lead.device)}</td>
                  <td className="pits-dash__muted">{lead.sourcePage || '—'}</td>
                  <td>
                    <span className={`pits-pill pits-pill--${lead.status}`}>{lead.status}</span>
                  </td>
                  <td className="pits-dash__nowrap">{dateFmt.format(new Date(lead.createdAt))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
