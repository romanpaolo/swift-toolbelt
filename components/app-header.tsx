"use client"

import Link from "next/link"
import { Wrench } from "lucide-react"

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center space-x-2">
          <Wrench className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">Paolo&apos;s ToolBelt</span>
        </Link>

        <nav className="ml-auto flex items-center space-x-6 text-sm font-medium">
          <Link
            href="/"
            className="transition-colors hover:text-foreground/80 text-foreground"
          >
            Home
          </Link>
          <Link
            href="#tools"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Tools
          </Link>
          <Link
            href="#about"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  )
}
