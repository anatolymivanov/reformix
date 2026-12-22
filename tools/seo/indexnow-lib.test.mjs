import assert from 'node:assert/strict'
import http from 'node:http'
import { once } from 'node:events'
import { describe, it } from 'node:test'
import {
  extractLocsFromSitemapXml,
  httpRequest,
  isIndexNowContentUrl,
  submitIndexNow,
} from './indexnow-lib.mjs'

describe('indexnow-lib httpRequest', () => {
  it('returns body over IPv4 with hard timeout', async () => {
    const server = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'text/plain' })
      res.end('pong')
    })
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const { port } = /** @type {import('node:net').AddressInfo} */ (server.address())

    try {
      const res = await httpRequest(`http://127.0.0.1:${port}/`, { timeoutMs: 3000 })
      assert.equal(res.status, 200)
      assert.equal(res.body, 'pong')
      assert.equal(res.ok, true)
    } finally {
      server.close()
    }
  })

  it('fails fast on timeout instead of hanging', async () => {
    const server = http.createServer((_req, res) => {
      // never respond
      void res
    })
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const { port } = /** @type {import('node:net').AddressInfo} */ (server.address())

    const started = Date.now()
    await assert.rejects(
      () => httpRequest(`http://127.0.0.1:${port}/hang`, { timeoutMs: 400 }),
      /timeout/i
    )
    const elapsed = Date.now() - started
    assert.ok(elapsed < 3000, `expected fail <3s, took ${elapsed}ms`)
    server.close()
  })
})

describe('indexnow-lib parsing', () => {
  it('extracts locs and filters legal URLs', () => {
    const locs = extractLocsFromSitemapXml(
      `<urlset><url><loc>https://www.reformix.barcelona/reformas-cocinas</loc></url>
       <url><loc>https://www.reformix.barcelona/privacidad</loc></url></urlset>`
    )
    assert.deepEqual(locs, [
      'https://www.reformix.barcelona/reformas-cocinas',
      'https://www.reformix.barcelona/privacidad',
    ])
    assert.equal(isIndexNowContentUrl(locs[0]), true)
    assert.equal(isIndexNowContentUrl(locs[1]), false)
  })

  it('submitIndexNow dry-run does not network', async () => {
    const result = await submitIndexNow(['https://www.reformix.barcelona/'], {
      dryRun: true,
    })
    assert.equal(result.dryRun, true)
    assert.equal(result.submitted, 1)
    assert.equal(result.payload.urlList.length, 1)
  })
})
