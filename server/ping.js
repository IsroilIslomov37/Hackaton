import { getDb, closeDb } from './db.js'

try {
  const db = await getDb()
  const res = await db.command({ ping: 1 })
  console.log('PING OK:', JSON.stringify(res))

  const { databases } = await db.admin().listDatabases()
  console.log('DATABASES:', databases.map((d) => d.name).join(', '))

  const cols = await db.listCollections().toArray()
  console.log(
    `COLLECTIONS in "${db.databaseName}":`,
    cols.length ? cols.map((c) => c.name).join(', ') : '(none yet)',
  )
} catch (err) {
  console.error('FAILED:', err.name, '-', err.message)
  process.exitCode = 1
} finally {
  await closeDb()
}
