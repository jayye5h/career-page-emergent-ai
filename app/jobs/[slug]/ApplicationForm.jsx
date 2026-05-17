'use client'
import { useState, useRef } from 'react'
import { User, Mail, Phone, MapPin, Linkedin, Globe, Briefcase, Wallet, Calendar, Paperclip, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

function Field({ label, icon: Icon, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-indigo-500 pointer-events-none" />
        )}
        {children}
      </div>
    </div>
  )
}

export default function ApplicationForm({ jobSlug, jobTitle }) {
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', currentLocation: '',
    linkedinUrl: '', portfolioUrl: '',
    experience: '', currentSalary: '', noticePeriod: ''
  })
  const [resume, setResume] = useState(null) // {name, base64}
  const [submitting, setSubmitting] = useState(false)
  const fileRef = useRef(null)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (f.size > 5 * 1024 * 1024) { toast.error('File too large. Max 5MB.'); return }
    const reader = new FileReader()
    reader.onload = () => {
      setResume({ name: f.name, base64: reader.result })
    }
    reader.readAsDataURL(f)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!form.fullName || !form.email || !form.phone) {
      toast.error('Please fill name, email and phone')
      return
    }
    setSubmitting(true)
    try {
      const payload = {
        jobSlug, ...form,
        resumeFileName: resume?.name || '',
        resumeBase64: resume?.base64 || ''
      }
      const res = await fetch('/api/applications', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Submission failed')
      toast.success(`Application submitted for ${jobTitle}!`)
      setForm({ fullName: '', email: '', phone: '', currentLocation: '', linkedinUrl: '', portfolioUrl: '', experience: '', currentSalary: '', noticePeriod: '' })
      setResume(null)
      if (fileRef.current) fileRef.current.value = ''
    } catch (err) {
      toast.error(err.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = 'pl-9 h-11 rounded-md border-slate-200 focus-visible:ring-indigo-500'

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 space-y-8">
      {/* Personal details */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">Personal details</h2>
        <div className="space-y-4">
          <Field label="Full name" icon={User}>
            <Input value={form.fullName} onChange={set('fullName')} placeholder="Enter first name" className={inputClass} />
          </Field>
          <Field label="Email ID" icon={Mail}>
            <Input type="email" value={form.email} onChange={set('email')} placeholder="Enter email id" className={inputClass} />
          </Field>
          <Field label="Phone Number" icon={Phone}>
            <Input value={form.phone} onChange={set('phone')} placeholder="Enter phone number" className={inputClass} />
          </Field>
          <Field label="Current Location" icon={MapPin}>
            <Input value={form.currentLocation} onChange={set('currentLocation')} placeholder="Enter location" className={inputClass} />
          </Field>
        </div>
      </div>

      {/* Profile Information */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">Profile Information</h2>
        <div className="space-y-4">
          <Field label="LinkedIn URL" icon={Linkedin}>
            <Input value={form.linkedinUrl} onChange={set('linkedinUrl')} placeholder="Enter linkedin url" className={inputClass} />
          </Field>
          <Field label="Portfolio/Website/GitHub URL" icon={Globe}>
            <Input value={form.portfolioUrl} onChange={set('portfolioUrl')} placeholder="Enter url" className={inputClass} />
          </Field>
        </div>
      </div>

      {/* Additional Information */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">Additional Information</h2>
        <div className="space-y-4">
          <Field label="Experience in years" icon={Briefcase}>
            <Input value={form.experience} onChange={set('experience')} placeholder="Enter your experience" className={inputClass} />
          </Field>
          <Field label="Current Annual Salary (For eg: ₹ 7,75,000)" icon={Wallet}>
            <Input value={form.currentSalary} onChange={set('currentSalary')} placeholder="Enter current salary" className={inputClass} />
          </Field>
          <Field label="Notice period in days (For eg: 45 days)" icon={Calendar}>
            <Input value={form.noticePeriod} onChange={set('noticePeriod')} placeholder="Enter notice period" className={inputClass} />
          </Field>
        </div>
      </div>

      {/* Resume */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Resume or CV</h2>
        <p className="text-sm text-slate-500 mb-4">Kindly Attach your resume below. (File size up to 5 MB.)</p>
        <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="hidden" id="resume-upload" />
        <label htmlFor="resume-upload" className="inline-flex items-center gap-2 px-4 py-2 border border-indigo-300 rounded-full text-indigo-700 text-sm cursor-pointer hover:bg-indigo-50">
          <Paperclip className="h-4 w-4" />
          {resume ? resume.name : 'Add attachment'}
        </label>
      </div>

      <Button type="submit" disabled={submitting} className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white rounded-md px-8 py-3 h-auto text-base font-semibold">
        {submitting ? (<><Loader2 className="h-4 w-4 animate-spin mr-2" /> Submitting...</>) : 'Submit application'}
      </Button>
    </form>
  )
}
