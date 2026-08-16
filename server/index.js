import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { ObjectId } from 'mongodb'
import { getDb } from './db.js'

const app = express()
app.use(cors())
app.use(express.json())

// Only these collections are reachable through the generic CRUD routes below.
// Add a name here before using it from the frontend.
const ALLOWED = new Set(['items', 'users', 'events'])

function collectionOr404(req, res) {
  const { collection } = req.params
  if (!ALLOWED.has(collection)) {
    res.status(404).json({ error: `Unknown collection "${collection}"` })
    return null
  }
  return collection
}

function toObjectId(id, res) {
  if (!ObjectId.isValid(id)) {
    res.status(400).json({ error: 'Malformed id' })
    return null
  }
  return new ObjectId(id)
}

app.get('/api/health', async (_req, res) => {
  const db = await getDb()
  await db.command({ ping: 1 })
  res.json({ ok: true, db: db.databaseName })
})

app.get('/api/:collection', async (req, res) => {
  const name = collectionOr404(req, res)
  if (!name) return

  const limit = Math.min(Number(req.query.limit) || 50, 200)
  const db = await getDb()
  const docs = await db.collection(name).find({}).limit(limit).toArray()
  res.json(docs)
})

app.get('/api/:collection/:id', async (req, res) => {
  const name = collectionOr404(req, res)
  if (!name) return
  const _id = toObjectId(req.params.id, res)
  if (!_id) return

  const db = await getDb()
  const doc = await db.collection(name).findOne({ _id })
  if (!doc) return res.status(404).json({ error: 'Not found' })
  res.json(doc)
})

app.post('/api/:collection', async (req, res) => {
  const name = collectionOr404(req, res)
  if (!name) return

  const db = await getDb()
  const doc = { ...req.body, createdAt: new Date() }
  const { insertedId } = await db.collection(name).insertOne(doc)
  res.status(201).json({ ...doc, _id: insertedId })
})

app.patch('/api/:collection/:id', async (req, res) => {
  const name = collectionOr404(req, res)
  if (!name) return
  const _id = toObjectId(req.params.id, res)
  if (!_id) return

  const { _id: _ignored, ...patch } = req.body
  const db = await getDb()
  const doc = await db
    .collection(name)
    .findOneAndUpdate(
      { _id },
      { $set: { ...patch, updatedAt: new Date() } },
      { returnDocument: 'after' },
    )
  if (!doc) return res.status(404).json({ error: 'Not found' })
  res.json(doc)
})

app.delete('/api/:collection/:id', async (req, res) => {
  const name = collectionOr404(req, res)
  if (!name) return
  const _id = toObjectId(req.params.id, res)
  if (!_id) return

  const db = await getDb()
  const { deletedCount } = await db.collection(name).deleteOne({ _id })
  if (!deletedCount) return res.status(404).json({ error: 'Not found' })
  res.status(204).end()
})

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: err.message })
})

const port = Number(process.env.PORT) || 3000
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`)
})
