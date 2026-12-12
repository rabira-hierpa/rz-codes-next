/**
 * Apply pending migrations. Run with `bun run migrate`.
 *
 * Used instead of `payload migrate`, which can stall while loading the config
 * and then exit 0 without migrating anything. Here the exit code starts as 1
 * and only becomes 0 once the migrations have actually finished.
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'

process.exitCode = 1

// Tells the adapter not to push or auto-migrate while connecting.
process.env.PAYLOAD_MIGRATING = 'true'

const payload = await getPayload({ config, disableOnInit: true })
await payload.db.migrate()
payload.logger.info('Done.')
await payload.destroy()

process.exit(0)
