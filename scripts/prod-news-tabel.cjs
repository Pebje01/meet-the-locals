// Migratie 20261207_120000_news op de productiedatabase: zet de tabellen van
// Reisnieuws (news en _news_v) neer, die daar nooit zijn aangemaakt. Zonder die
// tabellen geeft meetthelocals.nl/reisnieuws een 500.
//
// Elke stap controleert eerst of hij al bestaat, dus vaker draaien is veilig
// en bestaande gegevens veranderen niet. De SQL zelf staat in
// migrations/news-sql.cjs, die moet ernaast staan.
//
// Draaien in de app-container (zie CLAUDE.md, "Productie DB"):
//   docker cp migrations/news-sql.cjs <container>:/app/news-sql.cjs
//   docker cp scripts/prod-news-tabel.cjs <container>:/app/prod-news-tabel.cjs
//   docker exec -w /app <container> node prod-news-tabel.cjs
const { Client } = require('pg')
const statements = require('./news-sql.cjs')

;(async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URI })
  await client.connect()

  const bestaat = async () =>
    (await client.query(`select to_regclass('public.news') as news, to_regclass('public._news_v') as versies`)).rows[0]

  console.log('voor:', JSON.stringify(await bestaat()))
  await client.query('BEGIN')
  for (const statement of statements) await client.query(statement)

  const name = '20261207_120000_news'
  const exists = await client.query('select 1 from payload_migrations where name = $1', [name])
  if (exists.rowCount === 0) {
    const batch = await client.query('select coalesce(max(batch), 0) + 1 as b from payload_migrations')
    await client.query(
      'insert into payload_migrations (name, batch, updated_at, created_at) values ($1, $2, now(), now())',
      [name, batch.rows[0].b],
    )
    console.log('migratie geregistreerd in batch', batch.rows[0].b)
  } else {
    console.log('migratie stond al geregistreerd')
  }
  await client.query('COMMIT')

  console.log('na:', JSON.stringify(await bestaat()))
  await client.end()
})().catch(async (e) => {
  console.error('FOUT', e.message)
  process.exit(1)
})
