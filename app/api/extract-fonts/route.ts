import { NextRequest, NextResponse } from 'next/server'

export interface Font {
  name: string
  family: string
  url: string
  type: string
  size: string
  filename: string
  source: string
  license?: string
  isOpenSource: boolean
  previewText?: string
}

const KNOWN_LICENSES: Record<string, { name: string; isOpen: boolean }> = {
  ofl: { name: 'Open Font License', isOpen: true },
  mit: { name: 'MIT License', isOpen: true },
  apache: { name: 'Apache License', isOpen: true },
  cc0: { name: 'Creative Commons Zero', isOpen: true },
  cc: { name: 'Creative Commons', isOpen: true },
  gpl: { name: 'GPL License', isOpen: true },
  proprietary: { name: 'Proprietary', isOpen: false },
  commercial: { name: 'Commercial License', isOpen: false },
  subscription: { name: 'Subscription Required', isOpen: false },
}

function detectLicense(url: string, cssText?: string): { license?: string; isOpen: boolean } {
  const lowerUrl = url.toLowerCase()
  const lowerCss = (cssText || '').toLowerCase()

  for (const [key, value] of Object.entries(KNOWN_LICENSES)) {
    if (lowerUrl.includes(key) || lowerCss.includes(key)) {
      return { license: value.name, isOpen: value.isOpen }
    }
  }

  // Google Fonts is known to be open source
  if (lowerUrl.includes('fonts.google.com') || lowerUrl.includes('fonts.gstatic.com')) {
    return { license: 'Open Font License (OFL)', isOpen: true }
  }

  // Adobe Fonts requires subscription
  if (lowerUrl.includes('adobe') || lowerUrl.includes('typekit')) {
    return { license: 'Adobe Subscription Required', isOpen: false }
  }

  return { isOpen: false }
}

export async function POST(request: NextRequest) {
  try {
    const { url: urlString } = await request.json()

    if (!urlString) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    // Validate and normalize URL
    let url: URL
    try {
      // Auto-add https if no protocol
      let finalUrl = urlString.trim()
      if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
        finalUrl = 'https://' + finalUrl
      }
      url = new URL(finalUrl)
    } catch {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 })
    }

    // Fetch the page
    const response = await fetch(url.toString(), {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      timeout: 10000,
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch website (Status: ${response.status})` },
        { status: 400 }
      )
    }

    const html = await response.text()

    const foundFonts = new Map<string, Font>()

    // Extract from @font-face rules in <style> tags
    const styleRegex = /@font-face\s*{([^}]*(?:{[^}]*}[^}]*)*)}/gi
    let styleMatch

    while ((styleMatch = styleRegex.exec(html)) !== null) {
      const fontFaceRule = styleMatch[1]

      // Extract font-family
      const familyMatch = /font-family\s*:\s*['"]?([^'";\n}]+)['"]?[;}\n]/i.exec(fontFaceRule)
      const family = familyMatch ? familyMatch[1].trim().replace(/['"]/g, '') : 'Unknown'

      // Extract font-weight
      const weightMatch = /font-weight\s*:\s*(\d+|normal|bold)/i.exec(fontFaceRule)
      const weight = weightMatch ? weightMatch[1] : 'normal'

      // Extract src URLs
      const srcRegex = /url\(\s*['"]?([^'")\s]+)['"]?\s*\)/gi
      let srcMatch

      while ((srcMatch = srcRegex.exec(fontFaceRule)) !== null) {
        const fontUrl = srcMatch[1].trim()

        // Make URL absolute
        let absoluteUrl = fontUrl
        try {
          if (fontUrl.startsWith('/')) {
            absoluteUrl = new URL(fontUrl, url).href
          } else if (!fontUrl.startsWith('http')) {
            absoluteUrl = new URL(fontUrl, url).href
          }
        } catch {
          continue
        }

        // Skip data URIs
        if (absoluteUrl.startsWith('data:')) {
          continue
        }

        const filename = fontUrl.split('/').pop() || `font-${Date.now()}`
        const type = fontUrl.split('.').pop()?.toUpperCase() || 'Unknown'
        const { license, isOpen } = detectLicense(absoluteUrl, fontFaceRule)

        const fontKey = `${family}-${absoluteUrl}`

        if (!foundFonts.has(fontKey)) {
          foundFonts.set(fontKey, {
            name: `${family} (${weight})`,
            family,
            url: absoluteUrl,
            type,
            size: 'Unknown',
            filename,
            source: new URL(absoluteUrl).hostname || 'Unknown',
            license,
            isOpenSource: isOpen,
            previewText: 'The quick brown fox',
          })
        }
      }
    }

    // Extract from <link> tags pointing to CSS
    const linkRegex = /<link[^>]+href=['"]([^'"]+)['"][^>]*>/gi
    let linkMatch

    while ((linkMatch = linkRegex.exec(html)) !== null) {
      const cssUrl = linkMatch[1]

      let absoluteCssUrl = cssUrl
      try {
        if (cssUrl.startsWith('/')) {
          absoluteCssUrl = new URL(cssUrl, url).href
        } else if (!cssUrl.startsWith('http')) {
          absoluteCssUrl = new URL(cssUrl, url).href
        }
      } catch {
        continue
      }

      try {
        const cssResponse = await fetch(absoluteCssUrl, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          },
          timeout: 5000,
        })

        if (cssResponse.ok) {
          const cssText = await cssResponse.text()

          const cssStyleRegex = /@font-face\s*{([^}]*(?:{[^}]*}[^}]*)*)}/gi
          let cssStyleMatch

          while ((cssStyleMatch = cssStyleRegex.exec(cssText)) !== null) {
            const fontFaceRule = cssStyleMatch[1]

            const familyMatch = /font-family\s*:\s*['"]?([^'";\n}]+)['"]?[;}\n]/i.exec(
              fontFaceRule
            )
            const family = familyMatch ? familyMatch[1].trim().replace(/['"]/g, '') : 'Unknown'

            const weightMatch = /font-weight\s*:\s*(\d+|normal|bold)/i.exec(fontFaceRule)
            const weight = weightMatch ? weightMatch[1] : 'normal'

            const srcRegex = /url\(\s*['"]?([^'")\s]+)['"]?\s*\)/gi
            let srcMatch

            while ((srcMatch = srcRegex.exec(fontFaceRule)) !== null) {
              const fontUrl = srcMatch[1].trim()

              let absoluteUrl = fontUrl
              try {
                if (fontUrl.startsWith('/')) {
                  absoluteUrl = new URL(fontUrl, absoluteCssUrl).href
                } else if (!fontUrl.startsWith('http')) {
                  absoluteUrl = new URL(fontUrl, absoluteCssUrl).href
                }
              } catch {
                continue
              }

              if (absoluteUrl.startsWith('data:')) {
                continue
              }

              const filename = fontUrl.split('/').pop() || `font-${Date.now()}`
              const type = fontUrl.split('.').pop()?.toUpperCase() || 'Unknown'
              const { license, isOpen } = detectLicense(absoluteUrl, fontFaceRule)

              const fontKey = `${family}-${absoluteUrl}`

              if (!foundFonts.has(fontKey)) {
                foundFonts.set(fontKey, {
                  name: `${family} (${weight})`,
                  family,
                  url: absoluteUrl,
                  type,
                  size: 'Unknown',
                  filename,
                  source: new URL(absoluteUrl).hostname || 'Unknown',
                  license,
                  isOpenSource: isOpen,
                  previewText: 'The quick brown fox',
                })
              }
            }
          }
        }
      } catch (err) {
        // Silently handle CSS fetch errors
      }
    }

    console.log('[v0] Found fonts from CSS files:', foundFonts.size)

    // Extract fonts from Google Fonts
    if (html.includes('fonts.googleapis.com')) {
      const gfRegex = /https?:\/\/fonts\.googleapis\.com\/css[^'"\s<>]*/gi
      let gfMatch

      while ((gfMatch = gfRegex.exec(html)) !== null) {
        const gfUrl = gfMatch[0]

        try {
          const gfResponse = await fetch(gfUrl, {
            headers: {
              'User-Agent':
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            },
            timeout: 5000,
          })

          if (gfResponse.ok) {
            const gfCss = await gfResponse.text()

            const fontNames = gfUrl.match(/family=([^&]+)/i)
            if (fontNames) {
              const fontFamily = decodeURIComponent(fontNames[1]).split('+').join(' ')

              const srcRegex = /url\(\s*['"]?([^'")\s]+)['"]?\s*\)/gi
              let srcMatch

              while ((srcMatch = srcRegex.exec(gfCss)) !== null) {
                const fontUrl = srcMatch[1].trim()

                const filename = fontUrl.split('/').pop() || `${fontFamily}.woff2`
                const type = fontUrl.split('.').pop()?.toUpperCase() || 'WOFF2'

                const fontKey = `${fontFamily}-${fontUrl}`

                if (!foundFonts.has(fontKey)) {
                  foundFonts.set(fontKey, {
                    name: fontFamily,
                    family: fontFamily,
                    url: fontUrl,
                    type,
                    size: 'Unknown',
                    filename,
                    source: 'Google Fonts',
                    license: 'Open Font License (OFL)',
                    isOpenSource: true,
                    previewText: 'The quick brown fox',
                  })
                }
              }
            }
          }
        } catch (err) {
          // Silently handle Google Fonts fetch errors
        }
      }
    }

    if (foundFonts.size === 0) {
      return NextResponse.json(
        {
          error: 'No fonts found on this website. The website may not load custom fonts or may have restrictions.',
        },
        { status: 404 }
      )
    }

    return NextResponse.json({
      fonts: Array.from(foundFonts.values()),
      url: url.toString(),
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to extract fonts from the website' },
      { status: 500 }
    )
  }
}
