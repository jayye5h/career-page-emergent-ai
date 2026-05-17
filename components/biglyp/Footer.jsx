'use client'
import { Mail, Phone } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const subscribe = async () => {
    if (!email) return toast.error('Enter your email')
    setLoading(true)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email })
      })
      if (res.ok) { toast.success('Subscribed!'); setEmail('') }
      else toast.error('Failed to subscribe')
    } catch { toast.error('Network error') } finally { setLoading(false) }
  }

  return (
    <footer className="bg-[#1e1b4b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-white/10">
          <div>
            <div className="text-3xl font-extrabold tracking-tight">biglyp<span className="text-indigo-300">.</span></div>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="text-sm text-white/80">Subscribe to our newsletter</p>
            <div className="flex w-full max-w-md gap-2 bg-white rounded-md p-1">
              <Input placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)}
                className="border-0 bg-transparent text-slate-800 focus-visible:ring-0 focus-visible:ring-offset-0" />
              <Button onClick={subscribe} disabled={loading} className="bg-indigo-600 hover:bg-indigo-700">{loading ? '...' : 'Subscribe'}</Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          <div>
            <h4 className="font-semibold mb-4">About us</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Our team</li>
              <li>Partner With Us</li>
              <li>Testimonials</li>
              <li>Press</li>
              <li>Privacy policy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Career Discovery</li>
              <li>University Search</li>
              <li>Exam Preparation</li>
              <li>Educational Loans</li>
              <li>Visa Assistance</li>
              <li>Scholarship Search</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Study Destinations</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Study in USA</li>
              <li>Study in UK</li>
              <li>Study in Canada</li>
              <li>Study in Australia</li>
              <li>Study in Germany</li>
              <li>Study in India</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact us</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5" /><span>Email<br /><span className="text-white" suppressHydrationWarning>contact@biglyp.com</span></span></li>
              <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5" /><span>Phone<br /><span className="text-white">+91 6300712246</span></span></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-white/60 border-t border-white/10">
          Copyright © 2025 Biglyp | All Rights Reserved | Terms and Conditions | Privacy Policy | Refund Policy
        </div>
      </div>
    </footer>
  )
}
