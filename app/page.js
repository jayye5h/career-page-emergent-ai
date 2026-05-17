import { headers } from 'next/headers'
import Image from 'next/image'
import Navbar from '@/components/biglyp/Navbar'
import Footer from '@/components/biglyp/Footer'
import JobCard from '@/components/biglyp/JobCard'

async function getJobs() {
  try {
    const h = headers()
    const host = h.get('host')
    const proto = h.get('x-forwarded-proto') || 'https'
    const base = `${proto}://${host}`
    const res = await fetch(`${base}/api/jobs`, { cache: 'no-store' })
    if (!res.ok) return []
    const data = await res.json()
    return data.jobs || []
  } catch (e) {
    console.error('getJobs failed', e)
    return []
  }
}

const FEATURE_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwwfHx8fDE3NzkwMDU3OTd8MA&ixlib=rb-4.1.0&q=85&w=1600',
  clarity: 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxtYWduaWZ5aW5nJTIwZ2xhc3MlMjBjbGFyaXR5fGVufDB8fHx8MTc3OTAwNTc5Nnww&ixlib=rb-4.1.0&q=85&w=900',
  beHeard: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxwcmVzZW50YXRpb24lMjBtZWV0aW5nfGVufDB8fHx8MTc3OTAwNTc5N3ww&ixlib=rb-4.1.0&q=85&w=900',
  ownership: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwzfHx0ZWFtJTIwZGlzY3Vzc2lvbiUyMGxhcHRvcHxlbnwwfHx8fDE3NzkwMDU3OTd8MA&ixlib=rb-4.1.0&q=85&w=900',
  longTerm: 'https://images.unsplash.com/photo-1758518731706-be5d5230e5a5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHMlMjB0ZWFtfGVufDB8fHx8MTc3OTAwNTc5N3ww&ixlib=rb-4.1.0&q=85&w=900',
  diverse: 'https://images.unsplash.com/photo-1573496774426-fe3db3dd1731?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwyfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMGdyb3VwfGVufDB8fHx8MTc3OTAwNTc5N3ww&ixlib=rb-4.1.0&q=85&w=900'
}

export default async function HomePage() {
  const jobs = await getJobs()

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full h-[340px] sm:h-[420px] md:h-[480px] overflow-hidden">
        <img src={FEATURE_IMAGES.hero} alt="Biglyp team" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/40 to-slate-900/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="grid md:grid-cols-2 gap-8 w-full items-end pb-10 md:pb-16">
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Build Careers That<br />Shape Futures
            </h1>
            <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-xl">
              At Biglyp, you don't just work — you guide students toward life-changing decisions. Join a team that values clarity, consistency, and meaningful impact in education.
            </p>
          </div>
        </div>
      </section>

      {/* What makes Biglyp different */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">What makes Biglyp different?</h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base">Clarity, consistency, and meaningful impact — built into every role.</p>
          </div>

          {/* Asymmetric image grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Column 1: Clarity Over Noise + Designed for Long-Term Careers */}
            <div className="space-y-6">
              <FeatureBlock src={FEATURE_IMAGES.clarity} title="Clarity Over Noise"
                text="We focus on quality guidance over aggressive sales. If you prefer thoughtful conversations over pressure tactics, you'll fit in here." />
              <FeatureBlock src={FEATURE_IMAGES.longTerm} title="Designed for Long-Term Careers"
                text="Whether experienced or restarting your career, Biglyp is built for consistency, growth, and long-term engagement — not short-term gigs." />
            </div>
            {/* Column 2: Ownership (centered, vertically aligned) */}
            <div className="flex items-center">
              <FeatureBlock src={FEATURE_IMAGES.ownership} title="Ownership"
                text="We give you the opportunity to take complete responsibility and deliver a positive impact on every project." />
            </div>
            {/* Column 3: Be Heard + Open to Diverse Backgrounds */}
            <div className="space-y-6">
              <FeatureBlock src={FEATURE_IMAGES.beHeard} title="Be Heard"
                text="At Biglyp, you're free to speak openly, sharing your unique opinions and fresh ideas to help shape our community's future." />
              <FeatureBlock src={FEATURE_IMAGES.diverse} title="Open to Diverse Backgrounds"
                text="From seasoned counsellors to quiet champions returning to work, we value skill and intent over linear careers." />
            </div>
          </div>
        </div>
      </section>

      {/* Explore our opportunities */}
      <section id="opportunities" className="py-16 sm:py-20 bg-[#eeeeff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">Explore our opportunities</h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base">Be part of a mission that matters</p>
          </div>

          <div className="space-y-4 max-w-5xl mx-auto">
            {jobs.length === 0 && (
              <div className="text-center text-slate-500 py-8">Loading opportunities...</div>
            )}
            {jobs.map((job) => (
              <JobCard key={job.slug} job={job} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function FeatureBlock({ src, title, text }) {
  return (
    <div className="text-center">
      <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden shadow-sm">
        <img src={src} alt={title} className="w-full h-full object-cover" />
      </div>
      <h3 className="mt-4 text-lg sm:text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">{text}</p>
    </div>
  )
}
