import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { GIVING_TABLE } from '../../lib/giving-total'

const MIN = 5
const MAX = 10000

export async function POST(req: NextRequest) {
  try {
    const { name, email, amount } = await req.json()
    const dollars = Number(amount)

    if (!name?.trim() || !email?.trim() || !Number.isInteger(dollars) || dollars < MIN || dollars > MAX) {
      return NextResponse.json({ data: 'error', detail: 'invalid fields' }, { status: 400 })
    }

    const response = await fetch(
      `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/${encodeURIComponent(GIVING_TABLE)}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.AIRTABLE_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fields: {
            Name: name.trim(),
            Email: email.trim(),
            Amount: dollars,
          },
        }),
      },
    )

    if (!response.ok) {
      console.error('Airtable error:', await response.json().catch(() => response.status))
      return NextResponse.json({ data: 'error' }, { status: 500 })
    }

    // Let the progress bar pick up the new pledge on the next visit
    revalidateTag('giving-total', 'max')

    return NextResponse.json({ data: 'ok' })
  } catch (err) {
    console.error('Giving pledge error:', err)
    return NextResponse.json({ data: 'error' }, { status: 500 })
  }
}