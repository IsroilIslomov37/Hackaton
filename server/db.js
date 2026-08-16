import 'dotenv/config'
import dns from 'node:dns'
import { MongoClient } from 'mongodb'

// A loopback-only resolver here is a local DNS proxy (VPN/adblocker) that
// refuses the SRV lookups mongodb+srv:// needs. Fall back to public DNS.
if (dns.getServers().every((s) => s.startsWith('127.') || s === '::1')) {
  dns.setServers(['8.8.8.8', '1.1.1.1'])
}

const uri = process.env.MONGODB_URI
if (!uri) {
  throw new Error('MONGODB_URI is not set. Copy .env.example to .env and fill it in.')
}

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 15000,
})

let connected = null

/** Connects once and reuses the pool for every later call. */
export async function getDb() {
  if (!connected) {
    connected = client.connect()
  }
  await connected
  return client.db(process.env.MONGODB_DB || 'hackaton')
}

export async function closeDb() {
  await client.close()
  connected = null
}
