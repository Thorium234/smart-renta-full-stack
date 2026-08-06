"use client"
import React, { Suspense } from 'react'

const ThemeToggle = React.lazy(() => import('./ThemeToggle'))

export default function ThemeToggleWrapper() {
  return (
    <Suspense fallback={<button className="px-3 py-1 border rounded text-sm">Theme</button>}>
      <ThemeToggle />
    </Suspense>
  )
}
