import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

import { env } from "@/lib/env";
import * as schema from "./schema";

/**
 * Single shared MySQL pool.
 *
 * Next's dev server re-evaluates modules on every hot reload, so the pool is
 * cached on `globalThis` to avoid leaking a new pool (and its connections) per
 * reload. In production the module is evaluated once per worker.
 */
const globalForDb = globalThis as unknown as {
  __taxiyaaPool?: mysql.Pool;
};

function createPool(): mysql.Pool {
  const cfg = env.database;
  return mysql.createPool({
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    password: cfg.password,
    database: cfg.database,
    ssl: cfg.ssl ? { minVersion: "TLSv1.2" } : undefined,
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 5,
    idleTimeout: 60_000,
    enableKeepAlive: true,
    // Everything the app stores is UTC; decoding as strings would re-apply the
    // server's local offset on the way out.
    timezone: "Z",
    // Defence in depth against SQL injection via stacked statements: even if a
    // raw query were ever built with interpolation, `;`-chained statements are
    // rejected by the server.
    multipleStatements: false,
    // Keep DECIMAL/BIGINT out of float territory.
    decimalNumbers: false,
    supportBigNumbers: true,
    bigNumberStrings: false,
  });
}

export const pool: mysql.Pool = globalForDb.__taxiyaaPool ?? createPool();
if (!env.isProduction) globalForDb.__taxiyaaPool = pool;

export const db: MySql2Database<typeof schema> = drizzle(pool, {
  schema,
  mode: "default",
});

export { schema };
