// Worker de Cloudflare: delega todo a OpenNext y agrega el Cron Trigger del resumen diario.
import handler from "./.open-next/worker.js";

type Env = { CRON_SECRET?: string; NEXT_PUBLIC_SITE_URL?: string } & Record<string, unknown>;

export default {
  fetch: handler.fetch,

  async scheduled(_event: unknown, env: Env, ctx: { waitUntil(p: Promise<unknown>): void }) {
    const site = (env.NEXT_PUBLIC_SITE_URL || "https://www.uniluva.com").replace(/\/$/, "");
    const req = new Request(`${site}/api/cron/resumen`, {
      headers: { authorization: `Bearer ${env.CRON_SECRET ?? ""}` },
    });
    const res: Response = await handler.fetch(req, env, ctx);
    if (!res.ok) console.error("cron resumen falló", res.status, await res.text());
  },
};
