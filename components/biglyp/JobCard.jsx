'use client'
import Link from 'next/link'
import { Clock, Briefcase, IndianRupee } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Reusable Job Role Card (matches design 3)
export default function JobCard({ job }) {
  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 px-5 sm:px-8 py-5 sm:py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="flex-1 min-w-0">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
          {job.title}
          {job.subtitle && (
            <span className="ml-2 font-normal text-sm text-slate-500">{job.subtitle}</span>
          )}
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-indigo-600" /><span>{job.type}</span></span>
          <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-indigo-600" /><span>{job.experience}</span></span>
          <span className="inline-flex items-center gap-1.5"><IndianRupee className="h-4 w-4 text-indigo-600" /><span>{job.compensation}</span></span>
        </div>
      </div>
      <Link href={`/jobs/${job.slug}`} className="shrink-0">
        <Button variant="outline" className="border-indigo-600 text-indigo-700 hover:bg-indigo-600 hover:text-white rounded-md px-6">
          Apply Now
        </Button>
      </Link>
    </div>
  )
}
