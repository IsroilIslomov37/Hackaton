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

// Credentials go through the auth option rather than inside the URI, so a
// password containing #, @, / or % does not have to be percent-encoded.
// Falls back to whatever the URI carries, for hosts that supply a full one.
const { MONGODB_USER, MONGODB_PASSWORD } = process.env
const auth =
  MONGODB_USER && MONGODB_PASSWORD
    ? { auth: { username: MONGODB_USER, password: MONGODB_PASSWORD } }
    : {}

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 15000,
  ...auth,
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
