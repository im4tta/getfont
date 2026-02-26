'use client'

import React from "react"

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AlertTriangle, Info, Search, Lightbulb, Mail } from 'lucide-react'
import FontList from '@/components/FontList'
import EducationalGuide from '@/components/EducationalGuide'
import Logo from '@/components/Logo'
import ThemeToggle from '@/components/ThemeToggle'

import type { Font } from '@/app/api/extract-fonts/route'

const DOMAIN_SUGGESTIONS = ['.com', '.com.kh', '.gov.kh', '.org', '.net', '.io', '.co', '.dev', '.app', '.blog', '.site', '.online', '.store', '.tech', '.ai', '.me', '.info', '.biz', '.co.uk', '.de', '.fr', '.jp', '.au', '.ca', '.in']

export default function Page() {
  const [url, setUrl] = useState('')
  const [fonts, setFonts] = useState<Font[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const suggestionsRef = useRef<HTMLDivElement>(null)

  const handleUrlChange = (value: string) => {
    setUrl(value)
    
    // Generate suggestions based on input
    if (value.length > 0 && !value.includes('http')) {
      const lastDot = value.lastIndexOf('.')
      const hasNoTld = lastDot === -1 || (lastDot > 0 && value.substring(lastDot).length < 2)
      
      if (hasNoTld) {
        // Show matching TLDs
        const matching = DOMAIN_SUGGESTIONS.filter(tld => 
          tld.startsWith(value.substring(lastDot === -1 ? 0 : lastDot))
        )
        setSuggestions(matching.length > 0 ? matching : DOMAIN_SUGGESTIONS)
        setShowSuggestions(true)
      } else {
        setShowSuggestions(false)
      }
    } else {
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    const lastDot = url.lastIndexOf('.')
    const base = lastDot === -1 ? url : url.substring(0, lastDot)
    setUrl(base + suggestion)
    setShowSuggestions(false)
    inputRef.current?.focus()
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        inputRef.current && 
        !inputRef.current.contains(e.target as Node) &&
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleExtract = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) {
      setError('Please enter a valid URL')
      return
    }

    setLoading(true)
    setError('')
    setFonts([])
    setSearchQuery('')

    try {
      const response = await fetch('/api/extract-fonts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to extract fonts')
      }

      setFonts(data.fonts)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to extract fonts. Please check the URL and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const filteredFonts = fonts.filter(
    (font) =>
      font.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      font.family.toLowerCase().includes(searchQuery.toLowerCase()) ||
      font.source.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const groupedFonts = filteredFonts.reduce(
    (acc, font) => {
      const source = font.source
      if (!acc[source]) acc[source] = []
      acc[source].push(font)
      return acc
    },
    {} as Record<string, Font[]>
  )

  const handleExport = () => {
    const csv = [
      ['Name', 'Family', 'Type', 'Source', 'License', 'URL'].join(','),
      ...filteredFonts.map((font) =>
        [
          `"${font.name}"`,
          `"${font.family}"`,
          font.type,
          font.source,
          font.license || 'Unknown',
          `"${font.url}"`,
        ].join(',')
      ),
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `fonts-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">
      {/* Header */}
      <header className="sticky top-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-b border-border z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Logo className="w-12 h-12" />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                  FontExtract
                </h1>
                <p className="text-xs text-gray-800 dark:text-gray-300 font-semibold">
                  Extract fonts from any website
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <a
                href="https://t.me/tmeta9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-bold"
              >
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">Contact</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Critical Warning */}
        <Alert className="mb-6 border-2 border-red-500 bg-red-50 dark:bg-red-950/50 shadow-lg">
          <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
          <AlertTitle className="text-red-900 dark:text-red-100 font-bold text-base">Important Legal Notice</AlertTitle>
          <AlertDescription className="text-sm mt-2 text-red-900 dark:text-red-200 font-bold leading-relaxed">
            Downloading fonts may be subject to copyright and licensing restrictions. Only download
            fonts from websites where you have permission or the fonts are openly licensed. Verify
            the font's license terms before use. Unauthorized distribution or commercial use of
            copyrighted fonts is illegal.
          </AlertDescription>
        </Alert>

        {/* Form Section */}
        <Card className="mb-6 p-6 shadow-xl bg-white dark:bg-gray-800 backdrop-blur border-2 border-blue-200 dark:border-blue-900">
          <form onSubmit={handleExtract} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="url" className="block text-sm font-bold text-gray-900 dark:text-gray-100">
                Website URL
              </label>
              <div className="flex flex-col sm:flex-row gap-2 relative">
                <div className="flex-1 relative">
                  <Input
                    ref={inputRef}
                    id="url"
                    type="text"
                    placeholder="example.com (or https://example.com)"
                    value={url}
                    onChange={(e) => handleUrlChange(e.target.value)}
                    onFocus={() => url.length > 0 && !url.includes('http') && setSuggestions(DOMAIN_SUGGESTIONS) && setShowSuggestions(true)}
                    className="flex-1 text-base border-2 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-semibold placeholder:text-gray-500 dark:placeholder:text-gray-400"
                    disabled={loading}
                  />
                  {showSuggestions && suggestions.length > 0 && (
                    <div 
                      ref={suggestionsRef}
                      className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border-2 border-blue-200 dark:border-blue-700 rounded-md shadow-xl z-50 max-h-48 overflow-y-auto"
                    >
                      {suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="w-full px-4 py-2 text-left text-sm hover:bg-blue-100 dark:hover:bg-blue-900 text-gray-900 dark:text-gray-100 first:rounded-t-md last:rounded-b-md transition-colors font-bold"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white shadow-lg font-bold"
                >
                  <Search className="w-4 h-4 mr-2" />
                  {loading ? 'Extracting...' : 'Extract Fonts'}
                </Button>
              </div>
            </div>

            {error && (
              <Alert className="bg-red-50 dark:bg-red-950/50 border-2 border-red-500 shadow-lg">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                <AlertTitle className="text-red-900 dark:text-red-100 font-bold text-base">Error</AlertTitle>
                <AlertDescription className="text-red-900 dark:text-red-200 font-bold">{error}</AlertDescription>
              </Alert>
            )}
          </form>
        </Card>

        {/* Results Section */}
        {fonts.length > 0 && (
          <Card className="mb-6 p-4 shadow-xl bg-white dark:bg-gray-800 backdrop-blur border-2 border-blue-200 dark:border-blue-900">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex-1 w-full sm:w-auto">
                <Input
                  type="text"
                  placeholder="Search fonts by name, family, or source..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-base border-2 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-bold placeholder:text-gray-500 dark:placeholder:text-gray-400"
                />
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Button
                  onClick={handleExport}
                  variant="outline"
                  className="text-xs sm:text-sm border-2 border-blue-500 text-blue-800 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950 font-bold"
                  disabled={filteredFonts.length === 0}
                >
                  Export ({filteredFonts.length})
                </Button>
              </div>
            </div>
            <div className="mt-3 text-xs sm:text-sm text-gray-900 dark:text-gray-100 font-bold">
              Found {fonts.length} font(s) • Showing {filteredFonts.length}
            </div>
          </Card>
        )}

        {/* Tabs Section */}
        {fonts.length > 0 && (
          <Tabs defaultValue="fonts" className="space-y-4">
            <TabsList className="grid w-full max-w-md grid-cols-2 bg-white dark:bg-gray-800 backdrop-blur border-2 border-blue-200 dark:border-blue-800 p-1">
              <TabsTrigger value="fonts" className="font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
                Found Fonts ({filteredFonts.length})
              </TabsTrigger>
              <TabsTrigger value="education" className="font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
                Educational Info
              </TabsTrigger>
            </TabsList>

            <TabsContent value="fonts" className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {filteredFonts.length === 0 ? (
                <Card className="p-8 text-center shadow-lg bg-white dark:bg-gray-800 backdrop-blur">
                  <p className="text-gray-900 dark:text-gray-100 font-bold text-base">No fonts match your search criteria.</p>
                </Card>
              ) : (
                <div className="space-y-6">
                  {Object.entries(groupedFonts).map(([source, sourceFonts]) => (
                    <div key={source}>
                      <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-3 text-sm uppercase tracking-wider bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                        {source} ({sourceFonts.length})
                      </h3>
                      <div className="space-y-3">
                        <FontList fonts={sourceFonts} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="education">
              <EducationalGuide />
            </TabsContent>
          </Tabs>
        )}

        {/* Educational Content When No Fonts */}
        {!loading && fonts.length === 0 && !error && (
          <div className="space-y-6">
            <Card className="p-6 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-950 dark:to-cyan-950 border-2 border-blue-200 dark:border-blue-800 shadow-xl">
              <div className="flex gap-4 items-start">
                <Lightbulb className="w-8 h-8 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                    How to Use This Tool
                  </h2>
                  <ol className="space-y-2 text-sm text-gray-900 dark:text-gray-200 list-decimal list-inside font-bold">
                    <li>Enter a website URL (e.g., https://google.com)</li>
                    <li>Click "Extract Fonts" to analyze the page</li>
                    <li>View all fonts discovered on that website</li>
                    <li>Download fonts that are openly available</li>
                    <li>Check the "Educational Info" tab to learn about font licensing</li>
                  </ol>
                </div>
              </div>
            </Card>

            <EducationalGuide />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-blue-200 dark:border-blue-800 mt-12 py-8 bg-white/90 dark:bg-gray-900/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Logo className="w-8 h-8" />
            <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
              FontExtract
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-900 dark:text-gray-200 mb-3 font-bold">
            <strong>Educational Disclaimer:</strong> This tool is for learning purposes only. Users
            are solely responsible for ensuring they have the right to download and use fonts. Always
            respect intellectual property rights and licensing agreements.
          </p>
          <div className="flex items-center justify-center gap-4 text-xs sm:text-sm text-gray-800 dark:text-gray-300 font-semibold">
            <p>© 2024 FontExtract</p>
            <span>•</span>
            <a
              href="https://t.me/tmeta9"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 dark:text-blue-400 hover:underline font-bold"
            >
              Contact: t.me/tmeta9
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
