import { NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import { getDb } from '@/lib/mongodb'
import { SEED_JOBS } from '@/lib/jobsData'

const JOBS_COLLECTION = 'jobs'
const APPLICATIONS_COLLECTION = 'applications'

function cors(res) {
  res.headers.set('Access-Control-Allow-Origin', '*')
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  return res
}

async function ensureSeed() {
  const db = await getDb()
  const count = await db.collection(JOBS_COLLECTION).countDocuments()
  if (count === 0) {
    const docs = SEED_JOBS.map((j, idx) => ({
      id: uuidv4(),
      ...j,
      order: idx,
      isActive: true,
      createdAt: new Date().toISOString()
    }))
    await db.collection(JOBS_COLLECTION).insertMany(docs)
  }
}

export async function OPTIONS() {
  return cors(NextResponse.json({}, { status: 200 }))
}

export async function GET(request, { params }) {
  try {
    await ensureSeed()
    const db = await getDb()
    const pathSegments = params?.path || []
    const [resource, identifier] = pathSegments

    // GET /api - health
    if (!resource) {
      return cors(NextResponse.json({ status: 'ok', service: 'biglyp-careers-api' }))
    }

    // GET /api/jobs
    if (resource === 'jobs' && !identifier) {
      const jobs = await db.collection(JOBS_COLLECTION)
        .find({ isActive: true }, { projection: { _id: 0 } })
        .sort({ order: 1 })
        .toArray()
      return cors(NextResponse.json({ jobs }))
    }

    // GET /api/jobs/:slug
    if (resource === 'jobs' && identifier) {
      const job = await db.collection(JOBS_COLLECTION)
        .findOne({ slug: identifier, isActive: true }, { projection: { _id: 0 } })
      if (!job) return cors(NextResponse.json({ error: 'Job not found' }, { status: 404 }))
      return cors(NextResponse.json({ job }))
    }

    // GET /api/applications - admin list
    if (resource === 'applications' && !identifier) {
      const apps = await db.collection(APPLICATIONS_COLLECTION)
        .find({}, { projection: { _id: 0, resumeBase64: 0 } })
        .sort({ createdAt: -1 })
        .toArray()
      return cors(NextResponse.json({ applications: apps }))
    }

    return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }))
  } catch (e) {
    console.error('GET error:', e)
    return cors(NextResponse.json({ error: 'Server error', message: e.message }, { status: 500 }))
  }
}

export async function POST(request, { params }) {
  try {
    const db = await getDb()
    const pathSegments = params?.path || []
    const [resource] = pathSegments
    const body = await request.json()

    // POST /api/applications
    if (resource === 'applications') {
      const required = ['jobSlug', 'fullName', 'email', 'phone']
      for (const f of required) {
        if (!body[f] || String(body[f]).trim() === '') {
          return cors(NextResponse.json({ error: `Missing field: ${f}` }, { status: 400 }))
        }
      }

      const job = await db.collection(JOBS_COLLECTION).findOne({ slug: body.jobSlug })
      if (!job) return cors(NextResponse.json({ error: 'Invalid job' }, { status: 400 }))

      const application = {
        id: uuidv4(),
        jobSlug: body.jobSlug,
        jobTitle: job.title,
        fullName: body.fullName,
        email: body.email,
        phone: body.phone,
        currentLocation: body.currentLocation || '',
        linkedinUrl: body.linkedinUrl || '',
        portfolioUrl: body.portfolioUrl || '',
        experience: body.experience || '',
        currentSalary: body.currentSalary || '',
        noticePeriod: body.noticePeriod || '',
        resumeFileName: body.resumeFileName || '',
        resumeBase64: body.resumeBase64 || '',
        status: 'submitted',
        createdAt: new Date().toISOString()
      }
      await db.collection(APPLICATIONS_COLLECTION).insertOne(application)
      const { resumeBase64, ...safe } = application
      return cors(NextResponse.json({ success: true, application: safe }, { status: 201 }))
    }

    // POST /api/jobs - admin create
    if (resource === 'jobs') {
      if (!body.slug || !body.title) {
        return cors(NextResponse.json({ error: 'slug and title required' }, { status: 400 }))
      }
      const job = {
        id: uuidv4(),
        slug: body.slug,
        title: body.title,
        subtitle: body.subtitle || null,
        type: body.type || 'Fulltime',
        experience: body.experience || '2-4 Years',
        compensation: body.compensation || 'As per Market Standard',
        about: body.about || '',
        description: Array.isArray(body.description) ? body.description : [],
        order: body.order ?? 999,
        isActive: true,
        createdAt: new Date().toISOString()
      }
      await db.collection(JOBS_COLLECTION).insertOne(job)
      const { _id, ...rest } = job
      return cors(NextResponse.json({ success: true, job: rest }, { status: 201 }))
    }

    // POST /api/seed - force seed (idempotent if collection empty)
    if (resource === 'seed') {
      await ensureSeed()
      const count = await db.collection(JOBS_COLLECTION).countDocuments()
      return cors(NextResponse.json({ success: true, jobCount: count }))
    }

    // POST /api/newsletter - subscribe (stub)
    if (resource === 'newsletter') {
      if (!body.email) return cors(NextResponse.json({ error: 'email required' }, { status: 400 }))
      await db.collection('newsletter').insertOne({
        id: uuidv4(), email: body.email, createdAt: new Date().toISOString()
      })
      return cors(NextResponse.json({ success: true }))
    }

    return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }))
  } catch (e) {
    console.error('POST error:', e)
    return cors(NextResponse.json({ error: 'Server error', message: e.message }, { status: 500 }))
  }
}

export async function DELETE(request, { params }) {
  try {
    const db = await getDb()
    const pathSegments = params?.path || []
    const [resource, identifier] = pathSegments

    if (resource === 'jobs' && identifier) {
      await db.collection(JOBS_COLLECTION).updateOne({ slug: identifier }, { $set: { isActive: false } })
      return cors(NextResponse.json({ success: true }))
    }
    return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }))
  } catch (e) {
    return cors(NextResponse.json({ error: 'Server error', message: e.message }, { status: 500 }))
  }
}
