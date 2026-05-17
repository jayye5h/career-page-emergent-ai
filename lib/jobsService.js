import { v4 as uuidv4 } from 'uuid'
import { getDb } from './mongodb'
import { SEED_JOBS } from './jobsData'

const JOBS_COLLECTION = 'jobs'

export async function ensureSeed() {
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

export async function listJobs() {
  await ensureSeed()
  const db = await getDb()
  return db.collection(JOBS_COLLECTION)
    .find({ isActive: true }, { projection: { _id: 0 } })
    .sort({ order: 1 })
    .toArray()
}

export async function getJobBySlug(slug) {
  await ensureSeed()
  const db = await getDb()
  return db.collection(JOBS_COLLECTION)
    .findOne({ slug, isActive: true }, { projection: { _id: 0 } })
}
