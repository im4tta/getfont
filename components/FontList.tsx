'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, AlertCircle, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import type { Font } from '@/app/api/extract-fonts/route'

interface FontListProps {
  fonts: Font[]
}

export default function FontList({ fonts }: FontListProps) {
  const [copied, setCopied] = useState<string | null>(null)
  const [downloading, setDownloading] = useState<Set<string>>(new Set())

  const handleDownload = async (font: Font) => {
    try {
      setDownloading((prev) => new Set([...prev, font.url]))
      
      // Use proxy API for all downloads to avoid CORS issues
      const response = await fetch('/api/download-font', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: font.url }),
      })

      if (!response.ok) {
        throw new Error('Download failed')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = font.filename
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Download failed:', error)
      alert('Failed to download font. Please try again.')
    } finally {
      setDownloading((prev) => {
        const newSet = new Set(prev)
        newSet.delete(font.url)
        return newSet
      })
    }
  }

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url)
    setCopied(url)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="grid gap-4">
      {fonts.map((font) => (
        <Card key={font.url} className="p-4 hover:shadow-2xl transition-all border-2 border-blue-200 dark:border-blue-900 bg-white dark:bg-gray-800 backdrop-blur">
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 dark:text-gray-100 break-words text-lg">{font.name}</h3>
                <p className="text-xs text-gray-800 dark:text-gray-300 mt-1 break-all font-bold">{font.family}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleCopyUrl(font.url)}
                  className="text-xs border-2 border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950"
                >
                  {copied === font.url ? (
                    <Check className="w-3.5 h-3.5 text-green-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </Button>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white text-xs font-bold shadow-lg"
                  onClick={() => handleDownload(font)}
                  disabled={downloading.has(font.url)}
                >
                  <Download className="w-3.5 h-3.5 mr-1" />
                  {downloading.has(font.url) ? 'Downloading...' : 'Download'}
                </Button>
              </div>
            </div>

            {/* Font Preview */}
            <div className="mt-3 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 rounded-lg border-2 border-blue-200 dark:border-blue-800">
              <p className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-2">Preview:</p>
              <div
                style={{ fontFamily: font.family }}
                className="text-lg sm:text-xl font-medium text-gray-900 dark:text-gray-100 break-words"
              >
                {font.previewText || 'The quick brown fox jumps over the lazy dog'}
              </div>
            </div>

            {/* Font Details */}
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-900 dark:text-gray-100">
              <div>
                <span className="font-bold">Type:</span> <span className="font-bold">{font.type}</span>
              </div>
              <div>
                <span className="font-bold">Size:</span> <span className="font-bold">{font.size}</span>
              </div>
              {font.source && (
                <div className="col-span-2">
                  <span className="font-bold">Source:</span> <span className="font-bold">{font.source}</span>
                </div>
              )}
            </div>

            {/* License Warning */}
            {!font.isOpenSource && (
              <div className="flex gap-2 p-3 bg-yellow-100 dark:bg-yellow-950/50 border-2 border-yellow-400 dark:border-yellow-600 rounded-lg text-xs text-yellow-900 dark:text-yellow-100">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p className="font-bold">
                  <strong>License Unknown:</strong> Verify licensing before use. Check the source
                  website for terms.
                </p>
              </div>
            )}

            {font.license && (
              <div className="p-3 bg-green-100 dark:bg-green-950/50 border-2 border-green-400 dark:border-green-600 rounded-lg text-xs text-green-900 dark:text-green-100 font-bold">
                <strong>License:</strong> {font.license}
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  )
}
