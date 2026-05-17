import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import Navbar from '@/components/biglyp/Navbar'
import Footer from '@/components/biglyp/Footer'
import ApplicationForm from './ApplicationForm'
import { Clock, Briefcase, IndianRupee } from 'lucide-react'

async function getJob(slug) {
  try {
    const h = headers()
    const host = h.get('host')
    const proto = h.get('x-forwarded-proto') || 'https'
    const res = await fetch(`${proto}://${host}/api/jobs/${slug}`, { cache: 'no-store' })
    if (!res.ok) return null
    const data = await res.json()
    return data.job
  } catch { return null }
}

export async function generateMetadata({ params }) {
  const job = await getJob(params.slug)
  if (!job) return { title: 'Job not found — Biglyp Careers' }
  return {
    title: `${job.title} — Biglyp Careers`,
    description: `Apply for ${job.title} at Biglyp. ${job.type} • ${job.experience} • ${job.compensation}.`
  }
}

export default async function JobDetailPage({ params }) {
  const job = await getJob(params.slug)
  if (!job) return notFound()

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="bg-[#eeeeff] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
            {/* Left: Job details */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 lg:sticky lg:top-6">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                {job.title}
                {job.subtitle && (
                  <span className="ml-2 font-normal text-base text-slate-500">{job.subtitle}</span>
                )}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-indigo-600" /> {job.type}</span>
                <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-indigo-600" /> {job.experience}</span>
                <span className="inline-flex items-center gap-1.5"><IndianRupee className="h-4 w-4 text-indigo-600" /> {job.compensation}</span>
              </div>

              <div className="mt-8">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">About us</h2>
                <p className="mt-3 text-slate-600 leading-relaxed text-sm sm:text-base">{job.about}</p>
              </div>

              <div className="mt-8">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Job Description</h2>
                <ol className="mt-3 list-decimal list-inside space-y-2 text-slate-700 text-sm sm:text-base leading-relaxed">
                  {job.description.map((item, idx) => (
                    <li key={idx} className="pl-1">{item}</li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right: Application Form */}
            <ApplicationForm jobSlug={job.slug} jobTitle={job.title} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
