'use client'
import Link from 'next/link'
import { Phone, Mail, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="bg-[#1e1b4b] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-y-2">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="inline-flex items-center gap-2"><Phone className="h-3.5 w-3.5" /><span>+91 9900909999</span></span>
            <span className="inline-flex items-center gap-2"><Mail className="h-3.5 w-3.5" /><span suppressHydrationWarning>contact@biglyp.com</span></span>
          </div>
          <nav className="flex items-center gap-4 sm:gap-6 text-[11px] sm:text-xs">
            <Link href="#" className="hover:text-white/80">About Us</Link>
            <Link href="/" className="hover:text-white/80 font-semibold">Careers</Link>
            <Link href="#" className="hover:text-white/80">Contact Us</Link>
            <Link href="#" className="hover:text-white/80">Press Releases</Link>
          </nav>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-indigo-700">biglyp<span className="text-indigo-500">.</span></span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
            <button className="inline-flex items-center gap-1 hover:text-indigo-700">Educational Services <ChevronDown className="h-4 w-4" /></button>
            <button className="inline-flex items-center gap-1 hover:text-indigo-700">Financial Services <ChevronDown className="h-4 w-4" /></button>
            <button className="inline-flex items-center gap-1 hover:text-indigo-700">Other Services <ChevronDown className="h-4 w-4" /></button>
            <button className="inline-flex items-center gap-1 hover:text-indigo-700">EN <ChevronDown className="h-4 w-4" /></button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button variant="outline" className="border-indigo-600 text-indigo-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-md px-4 sm:px-6">Login</Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-md px-4 sm:px-6">Become a partner</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
