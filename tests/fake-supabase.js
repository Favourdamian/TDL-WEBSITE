// A stand-in for Supabase: runs the real migration in an in-memory Postgres and serves the
// small part of the Supabase web API this project uses, with real roles and access rules.
import { readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { PGlite } from "@electric-sql/pglite";

export const SECRET = "sb_secret_test";
export const PUBLISHABLE = "sb_publishable_test";
export const OWNER = { id: "00000000-0000-0000-0000-000000000001", email: "owner@test.dev", password: "owner-password-1" };
export const STRANGER = { id: "00000000-0000-0000-0000-000000000002", email: "stranger@test.dev", password: "stranger-password" };

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
export const tokenFor = (user) =>
  `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: user.id, role: "authenticated", exp: Math.floor(Date.now() / 1000) + 3600 })}.test`;

export async function startFakeSupabase(port = 0) {
  const db = new PGlite();
  // What a Supabase project has before our migration, including its open default grants
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema public, auth to anon, authenticated, service_role;
    grant execute on function auth.uid() to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
    create publication supabase_realtime;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const file of readdirSync(dir).sort()) await db.exec(readFileSync(new URL(file, dir), "utf8"));
  await db.query("insert into auth.users values ($1), ($2)", [OWNER.id, STRANGER.id]);
  await db.query("insert into public.admins (user_id) values ($1)", [OWNER.id]);

  const run = (role, uid, sql, params = []) =>
    db.transaction(async (tx) => {
      await tx.query("select set_config('test.uid', $1, true)", [uid || ""]);
      await tx.exec(`set local role ${role}`);
      // Dates as text and JSON as objects, like the real API
      return (await tx.query(sql, params)).rows;
    });

  const ident = (name) => {
    if (!/^[a-z_]+$/.test(name)) throw new Error(`bad name ${name}`);
    return name;
  };

  async function rest(req, url, body, role, uid) {
    const [, target, fn] = url.pathname.replace("/rest/v1", "").split("/");
    if (target === "rpc") {
      const names = Object.keys(body || {}).map(ident);
      const values = names.map((n) => (typeof body[n] === "object" ? JSON.stringify(body[n]) : body[n]));
      const rows = await run(role, uid, `select to_jsonb(public.${ident(fn)}(${names.map((n, i) => `${n} => $${i + 1}`).join(", ")})) as r`, values);
      return rows[0].r;
    }

    const table = `public.${ident(target)}`;
    const params = [];
    const where = [];
    for (const [key, value] of url.searchParams) {
      if (["select", "order", "limit", "offset", "columns", "on_conflict"].includes(key)) continue;
      const [, op, arg] = value.match(/^(eq|neq|in)\.(.*)$/);
      params.push(op === "in" ? arg.slice(1, -1).split(",").map((v) => v.replace(/^"|"$/g, "")) : arg);
      where.push(op === "in" ? `${ident(key)}::text = any($${params.length})` : `${ident(key)}::text ${op === "eq" ? "=" : "<>"} $${params.length}`);
    }
    const filter = where.length ? ` where ${where.join(" and ")}` : "";
    const returning = url.searchParams.has("select") ? ` returning to_jsonb(${target}) as r` : "";

    if (req.method === "GET") {
      const order = (url.searchParams.get("order") || "id").split(",").map((o) => o.split(".")).map(([c, d]) => `${ident(c)} ${d === "desc" ? "desc" : "asc"}`);
      const page = ` limit ${Number(url.searchParams.get("limit") || 1000)} offset ${Number(url.searchParams.get("offset") || 0)}`;
      const rows = (await run(role, uid, `select to_jsonb(t) as r from ${table} t${filter} order by ${order}${page}`, params)).map((x) => x.r);
      return req.headers.accept?.includes("pgrst.object") ? rows[0] : rows;
    }
    if (req.method === "DELETE") return (await run(role, uid, `delete from ${table}${filter}`, params), []);

    const names = Object.keys(Array.isArray(body) ? body[0] : body).map(ident);
    const row = JSON.stringify(Array.isArray(body) ? body[0] : body);
    params.push(row);
    const source = `jsonb_populate_record(null::${table}, $${params.length}::jsonb)`;
    if (req.method === "PATCH") {
      const sets = names.map((n) => `${n} = (select ${n} from ${source})`);
      return (await run(role, uid, `update ${table} set ${sets}${filter}${returning}`, params)).map((x) => x.r);
    }
    const conflict = req.headers.prefer?.includes("ignore-duplicates") ? " on conflict do nothing" : "";
    return run(role, uid, `insert into ${table} (${names}) select ${names} from ${source}${conflict}${returning}`, params);
  }

  function auth(url, body, uid) {
    const users = [OWNER, STRANGER];
    const view = (u) => ({ id: u.id, email: u.email, aud: "authenticated", role: "authenticated" });
    if (url.pathname.endsWith("/token")) {
      const user = users.find((u) => u.email === body.email && u.password === body.password);
      if (!user) return [400, { code: 400, error_code: "invalid_credentials", msg: "Invalid login credentials" }];
      return [200, { access_token: tokenFor(user), refresh_token: "r", token_type: "bearer", expires_in: 3600, user: view(user) }];
    }
    if (url.pathname.endsWith("/logout")) return [204, null];
    const user = users.find((u) => u.id === uid);
    if (!user) return [401, { message: "Not logged in" }];
    if (body?.password) user.password = body.password;
    return [200, view(user)];
  }

  const server = createServer(async (req, res) => {
    const reply = (status, data) => {
      res.writeHead(status, {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": req.headers["access-control-request-headers"] || "*",
        "Access-Control-Allow-Methods": "*"
      });
      res.end(status === 204 ? undefined : JSON.stringify(data));
    };
    try {
      if (req.method === "OPTIONS") return reply(200, {});
      let raw = "";
      for await (const chunk of req) raw += chunk;
      const body = raw ? JSON.parse(raw) : null;
      const url = new URL(req.url, "http://localhost");
      const bearer = req.headers.authorization?.replace("Bearer ", "");
      let role = req.headers.apikey === SECRET ? "service_role" : "anon";
      let uid = null;
      if (bearer && bearer !== PUBLISHABLE) {
        if (!bearer.endsWith(".test")) return reply(401, { message: "Invalid JWT" });
        uid = JSON.parse(Buffer.from(bearer.split(".")[1], "base64url")).sub;
        role = "authenticated";
      }
      if (url.pathname.startsWith("/auth/v1")) return reply(...auth(url, body, uid));
      reply(200, await rest(req, url, body, role, uid));
    } catch (err) {
      reply(err.code === "42501" ? 403 : 400, { code: err.code, message: err.message });
    }
  });
  await new Promise((r) => server.listen(port, "127.0.0.1", r));
  return { url: `http://127.0.0.1:${server.address().port}`, db, run, close: async () => { server.closeAllConnections(); server.close(); await db.close(); } };
}
