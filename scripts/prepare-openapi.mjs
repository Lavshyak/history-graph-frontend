// Downloads the backend OpenAPI document and repairs a MapOpenApi serialization
// bug before kubb generates the client.
//
// ASP.NET Core MapOpenApi writes `items: {}` for every repeated $ref inside a
// nullable array; only the first occurrence keeps its $ref. DtoRelationsToAdd
// references DtoRelation five times, so four relation groups lose their item
// type and kubb turns them into `unknown[]`. Swashbuckle's swagger.json has the
// full $refs but omits `required` arrays, so it is not a viable alternative.
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = process.env.OPENAPI_URL ?? 'http://localhost:6513/openapi/v1.json'
const output = resolve(root, 'tmp/openapi.json')

const response = await fetch(source)
if (!response.ok) {
    throw new Error(`Cannot fetch ${source}: ${response.status} ${response.statusText}`)
}

const spec = await response.json()
const relationsToAdd = spec.components?.schemas?.DtoRelationsToAdd?.properties
const firstItems = relationsToAdd?.continues?.items

if (firstItems && Object.keys(firstItems).length > 0) {
    for (const schema of Object.values(relationsToAdd)) {
        if (schema?.items && Object.keys(schema.items).length === 0) {
            schema.items = structuredClone(firstItems)
        }
    }
}

await mkdir(dirname(output), { recursive: true })
await writeFile(output, `${JSON.stringify(spec, null, 2)}\n`)
console.log(`wrote ${output}`)
