// Eco Tag articles store.
// GET  /api/articles  -> everyone can read the articles
// POST /api/articles  -> only works with the admin password (set as ADMIN_PASSWORD in Netlify)
import { getStore } from "@netlify/blobs";
import { timingSafeEqual } from "node:crypto";

const TAGS = ["Planet", "People", "Tips", "News"];
const reply = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

function passwordOk(given) {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected || !given) return false;
  const a = Buffer.from(String(given)), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function clean(list) {
  if (!Array.isArray(list) || list.length > 200) throw new Error("Too many articles");
  const text = (v, max) => String(v == null ? "" : v).slice(0, max);
  return list.map((a) => ({
    id: text(a.id, 120).replace(/[^a-z0-9-]/gi, "") || "post-" + Date.now().toString(36),
    title: text(a.title, 90).trim(),
    tag: TAGS.includes(a.tag) ? a.tag : "News",
    mins: Math.max(1, Math.min(20, parseInt(a.mins, 10) || 2)),
    teaser: text(a.teaser, 160).trim(),
    body: text(a.body, 12000).trim(),
    tip: text(a.tip, 200).trim(),
    cover: /^(https:\/\/[^\s"'<>]+|[a-z0-9-]+)$/i.test(String(a.cover || "")) ? text(a.cover, 400) : "",
    show: a.show !== false,
  })).filter((a) => a.title && a.body);
}

export default async (req) => {
  const store = getStore({ name: "ecotag-articles", consistency: "strong" });

  if (req.method === "GET") {
    const list = await store.get("all", { type: "json" });
    return reply(Array.isArray(list) ? list.filter((a) => a.show !== false) : []);
  }

  if (req.method === "POST") {
    if (!passwordOk(req.headers.get("x-admin-password"))) {
      await new Promise((r) => setTimeout(r, 800)); // slows down password guessing
      return reply({ error: "Wrong password" }, 401);
    }
    let body;
    try { body = await req.json(); } catch { return reply({ error: "Bad request" }, 400); }
    if (body.action === "check") {
      // Admins also need hidden articles, so send the full list back after login.
      const list = await store.get("all", { type: "json" });
      return reply({ ok: true, articles: Array.isArray(list) ? list : null });
    }
    if (body.action === "save") {
      try {
        const list = clean(body.articles);
        await store.setJSON("all", list);
        return reply({ ok: true, count: list.length });
      } catch (e) {
        return reply({ error: e.message || "Could not save" }, 400);
      }
    }
    return reply({ error: "Unknown action" }, 400);
  }

  return reply({ error: "Not allowed" }, 405);
};

export const config = { path: "/api/articles" };
