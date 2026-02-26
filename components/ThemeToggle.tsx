'use client'

import { Moon, Sun, Monitor } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex items-center gap-1 bg-secondary rounded-full p-1 border-2 border-border">
        <div className="w-8 h-8" />
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1 bg-secondary rounded-full p-1 border-2 border-border shadow-md">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme('light')}
        className={`rounded-full w-8 h-8 ${
          theme === 'light' ? 'bg-white dark:bg-gray-800 shadow-md' : ''
        }`}
        title="Light mode"
      >
        <Sun className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme('system')}
        className={`rounded-full w-8 h-8 ${
          theme === 'system' ? 'bg-white dark:bg-gray-800 shadow-md' : ''
        }`}
        title="System mode"
      >
        <Monitor className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme('dark')}
        className={`rounded-full w-8 h-8 ${
          theme === 'dark' ? 'bg-white dark:bg-gray-800 shadow-md' : ''
        }`}
        title="Dark mode"
      >
        <Moon className="h-4 w-4" />
      </Button>
    </div>
  )
}
