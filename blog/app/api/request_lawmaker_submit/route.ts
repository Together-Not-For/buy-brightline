import { NextRequest, NextResponse } from 'next/server'

// Saves lawmaker sign-ons to Airtable.
export async function POST(req: NextRequest) {
  try {
    const { name, chamber, email, phone, contact, role, authorized } =
      await req.json()

    if (!name?.trim() || !chamber?.trim() || !email?.trim() || !phone?.trim() || !contact?.trim() || !role?.trim() || !authorized ) {
      return NextResponse.json({ data: 'error', detail: 'missing fields' }, { status: 400 })
    }

    const response = await fetch(
      `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/${encodeURIComponent(
        process.env.AIRTABLE_TABLE_NAME_LAWMAKERS ?? 'Lawmakers Pledge',
      )}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.AIRTABLE_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          typecast: true, // lets Airtable add new single-select options for "Type" automatically
          fields: {
            "Lawmaker Name": name.trim(),
            Chamber: chamber.trim(),
            Email: email.trim(),
            Phone: phone?.trim() || undefined,
            'POC Name': contact.trim(),
            'POC Role': role?.trim() || undefined,
            Authorized: !!authorized,
          },
        }),
      },
    )

    if (!response.ok) {
      console.error('Airtable error:', await response.json().catch(() => response.status))
      return NextResponse.json({ data: 'error' }, { status: 500 })
    }

    return NextResponse.json({ data: 'ok' })
  } catch (err) {
    console.error('Org signup error:', err)
    return NextResponse.json({ data: 'error' }, { status: 500 })
  }
}