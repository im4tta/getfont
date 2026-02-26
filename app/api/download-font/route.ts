import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json({ error: 'Font URL is required' }, { status: 400 })
    }

    // Validate URL
    try {
      new URL(url)
    } catch {
      return NextResponse.json({ error: 'Invalid font URL' }, { status: 400 })
    }

    // Fetch the font file with multiple headers to bypass restrictions
    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': '*/*',
        'Accept-Encoding': 'gzip, deflate, br',
        'Accept-Language': 'en-US,en;q=0.9',
        'Referer': 'https://font-download.vercel.app/',
        'Origin': 'https://font-download.vercel.app',
      },
      timeout: 30000,
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to download font (Status: ${response.status})` },
        { status: response.status }
      )
    }

    // Get the font data
    const arrayBuffer = await response.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Return the font file
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': response.headers.get('content-type') || 'application/octet-stream',
        'Content-Length': buffer.length.toString(),
        'Cache-Control': 'public, max-age=3600',
      },
    })
  } catch (error) {
    console.error('Font download error:', error)
    return NextResponse.json(
      { error: 'Failed to download font. Please try again.' },
      { status: 500 }
    )
  }
}
