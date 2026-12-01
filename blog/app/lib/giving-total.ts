// Total pledged for Giving Tuesday, summed from the Amount column in Airtable.
// Refreshed at most every 5 minutes; every visitor in between gets the cached total.
const REVALIDATE_SECONDS = 60 * 5

export const GIVING_TABLE = process.env.AIRTABLE_TABLE_NAME_GIVING ?? 'Giving Tuesday Pledges'

export async function getGivingTotal(): Promise<number> {
  try {
    const baseId = process.env.AIRTABLE_BASE_ID
    const token = process.env.AIRTABLE_TOKEN

    let total = 0
    let offset: string | undefined = undefined

    do {
      const url = new URL(`https://api.airtable.com/v0/${baseId}/${encodeURIComponent(GIVING_TABLE)}`)
      url.searchParams.set('pageSize', '100')
      url.searchParams.set('fields[]', 'Amount')
      if (offset) url.searchParams.set('offset', offset)

      const res = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${token}` },
        next: { revalidate: REVALIDATE_SECONDS, tags: ['giving-total'] },
      })
      if (!res.ok) throw new Error(`Airtable error: ${res.status}`)

      const data: { records: { fields: { Amount?: number } }[]; offset?: string } = await res.json()
      for (const r of data.records) total += Number(r.fields.Amount) || 0
      offset = data.offset
    } while (offset)

    return total
  } catch (err) {
    // Never break the page over the progress bar
    console.error('Failed to fetch Giving Tuesday total:', err)
    return 0
  }
}