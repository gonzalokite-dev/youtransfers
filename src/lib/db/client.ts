import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * Minimal database adapter. Production/staging: Postgres (Supabase) via postgres-js and
 * DATABASE_URL. Development/test without DATABASE_URL: embedded Postgres (PGlite) persisted in
 * .data/pglite — same SQL, same constraints (including the anti-overbooking exclusion constraint).
 */
export interface Queryable {
  query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T[]>;
}
export interface Db extends Queryable {
  tx<T>(fn: (q: Queryable) => Promise<T>): Promise<T>;
}

const globalRef = globalThis as unknown as { __ytDb?: Promise<Db> };

async function createPglite(): Promise<Db> {
  const { PGlite } = await import("@electric-sql/pglite");
  const { btree_gist } = await import("@electric-sql/pglite/contrib/btree_gist");
  const dataDir = process.env.PGLITE_DIR ?? (process.env.NODE_ENV === "test" ? undefined : path.join(process.cwd(), ".data", "pglite"));
  const pg = await PGlite.create({ dataDir, extensions: { btree_gist } });
  const wrap = (q: { query: typeof pg.query }): Queryable => ({
    async query(sql, params) {
      const r = await q.query(sql, params as unknown[]);
      return r.rows as never;
    },
  });
  return { ...wrap(pg), tx: (fn) => pg.transaction((t) => fn(wrap(t))) };
}

async function createPostgres(url: string): Promise<Db> {
  const { default: postgres } = await import("postgres");
  const sql = postgres(url, { max: 5, prepare: false, ssl: url.includes("localhost") ? false : "require" });
  type Unsafe = { unsafe: (q: string, p?: never[]) => PromiseLike<unknown> };
  const wrap = (s: Unsafe): Queryable => ({
    async query(q, params) {
      return (await s.unsafe(q, (params ?? []) as never[])) as never;
    },
  });
  return {
    ...wrap(sql as unknown as Unsafe),
    tx: async <T,>(fn: (q: Queryable) => Promise<T>) => (await sql.begin((t) => fn(wrap(t as unknown as Unsafe)))) as unknown as T,
  };
}

async function migrate(db: Db) {
  await db.query(`CREATE TABLE IF NOT EXISTS _migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`);
  const dir = path.join(process.cwd(), "db", "migrations");
  const files = readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
  const done = new Set((await db.query<{ name: string }>(`SELECT name FROM _migrations`)).map((r) => r.name));
  for (const f of files) {
    if (done.has(f)) continue;
    const sqlText = readFileSync(path.join(dir, f), "utf8");
    await db.tx(async (q) => {
      for (const stmt of splitSql(sqlText)) await q.query(stmt);
      await q.query(`INSERT INTO _migrations (name) VALUES ($1)`, [f]);
    });
  }
}

/** Splits a migration file into statements (no procedural bodies are used in migrations). */
export function splitSql(text: string): string[] {
  return text
    .split(/\n/)
    .filter((l) => !l.trim().startsWith("--"))
    .join("\n")
    .split(/;\s*(?:\n|$)/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function getDb(): Promise<Db> {
  if (!globalRef.__ytDb) {
    globalRef.__ytDb = (async () => {
      const url = process.env.DATABASE_URL;
      const db = url ? await createPostgres(url) : await createPglite();
      if (!url || process.env.RUN_MIGRATIONS === "true") await migrate(db);
      const { seedIfEmpty } = await import("./seed");
      await seedIfEmpty(db);
      return db;
    })();
    globalRef.__ytDb.catch(() => {
      globalRef.__ytDb = undefined;
    });
  }
  return globalRef.__ytDb;
}

/** Test helper: a fresh in-memory database. */
export async function createTestDb(): Promise<Db> {
  const db = await createPglite();
  await migrate(db);
  const { seedIfEmpty } = await import("./seed");
  await seedIfEmpty(db);
  return db;
}
